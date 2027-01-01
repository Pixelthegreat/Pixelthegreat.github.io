const elem_program = document.getElementById('program');
const elem_param_stepped = document.getElementById('param-stepped');
const elem_param_speed = document.getElementById('param-speed');
const elem_param_input = document.getElementById('param-input');
const elem_state_running = document.getElementById('state-running');
const elem_state_sp = document.getElementById('state-sp');
const elem_state_ip = document.getElementById('state-ip');
const elem_state_inst = document.getElementById('state-inst');
const elem_state_b = document.getElementById('state-b');
const elem_state_a = document.getElementById('state-a');
const elem_output = document.getElementById('output');

const examples = {
	'hello': 'x4.8+/x6.5+/x7.4-^//x7.1-/x3.4-/x2./x7.7+/x7.1-/x7.2+/x7.4-/x6.4+/x2.1+/x82+/',
	'truth': '7#x3./$2:x3.-?#x3.1+/%6-#',
	'echo': 'xz:^/82+-?@#',
};

var state_sp = 0;
var state_memory = null;
var state_running = false;
var state_stepped = false;
var state_step = false;
var state_input = null;
var state_input_position = 0;

function example(name) {
	elem_program.value = examples[name];
}

function popB() {

	if (!state_running || state_sp > 32765) {

		stop();
		return 0;
	}
	let value = state_memory[state_sp+1];
	let ip = state_memory[state_sp];

	state_memory[++state_sp] = ip;

	return value;
}

function popIP() {

	if (!state_running || state_sp > 32765) {

		stop();
		return 0;
	}
	return state_memory[state_sp++];
}

function pushB(value) {

	if (!state_running || !state_sp) {

		stop();
		return 0;
	}
	let ip = state_memory[state_sp];
	state_memory[--state_sp] = ip;
	state_memory[state_sp+1] = value;
}

function shiftDown() {

	if (!state_running || !state_sp) {

		stop();
		return;
	}
	let sp = --state_sp;

	state_memory[sp] ^= state_memory[sp+1];
	state_memory[sp+1] ^= state_memory[sp];
	state_memory[sp] ^= state_memory[sp+1];
}

function shiftUp() {

	if (!state_running || state_sp > 32765) {

		stop();
		return;
	}
	let sp = ++state_sp;

	state_memory[sp-1] ^= state_memory[sp];
	state_memory[sp] ^= state_memory[sp-1];
	state_memory[sp-1] ^= state_memory[sp];
}

function updateState() {

	if (state_running)
		elem_state_running.innerHTML =
			state_stepped? 'stepped': 'running';

	if (elem_param_speed.value > 60 && !state_stepped)
		return;

	elem_state_sp.value = state_sp+'';
	if (state_memory) {

		elem_state_ip.value = state_memory[state_sp]+'';
		elem_state_inst.value = String.fromCharCode(
			state_memory[state_memory[state_sp]]
		);
		elem_state_b.value = state_memory[state_sp+1]+'';
		elem_state_a.value = state_memory[state_sp+2]+'';
	}
}

function update() {

	if (!state_running || (state_stepped && !state_step))
		return;
	state_step = false;

	let ip = state_memory[state_sp];
	let a, b;

	if (ip >= 32768) {

		stop();
		return;
	}
	switch (state_memory[ip]) {
		case 126: /* ~ */
			b = popB();
			a = popB();
			pushB(b);
			pushB(a);
			break;
		case 64: /* @ */
			popB();
			break;
		case 35: /* # */
			popIP();
			updateState();
			return;
		case 49: /* 1-8 */
		case 50:
		case 51:
		case 52:
		case 53:
		case 54:
		case 55:
		case 56:
			pushB(state_memory[ip] - 48);
			break;
		case 120: /* x */
			pushB(16);
			break;
		case 122: /* z */
			pushB(0);
			break;
		case 46: /* . */
			b = popB();
			a = popB();
			pushB(a * b);
			break;
		case 43: /* + */
			b = popB();
			a = popB();
			pushB(a + b);
			break;
		case 45: /* - */
			b = popB();
			a = popB();
			pushB(a - b);
			break;
		case 58: /* : */
			if (state_input_position > state_input.length)
				pushB(0);
			else pushB(state_input.charCodeAt(state_input_position++));
			break;
		case 47: /* / */
			elem_output.value += String.fromCharCode(popB());
			break;
		case 94: /* ^ */
			b = popB();
			pushB(b);
			pushB(b);
			break;
		case 37: /* % */
			pushB(ip);
			break;
		case 63: /* ? */
			b = popB();
			if (b) ip++;
			break;
		case 38: /* & */
			if (state_memory && state_memory[state_sp+1])
				ip++;
			break;
		case 60: /* < */
			shiftDown();
			break;
		case 62: /* > */
			shiftUp();
			break;
		case 39: /* ' */
			pushB(state_sp);
			break;
		case 42: /* * */
			b = popB() & 0x7fff;
			a = state_sp + 1;

			if (b < a || !state_memory) break;

			for (let i = 0; i < (b - a) / 2; i++) {

				state_memory[a + i] ^= state_memory[b - i - 1];
				state_memory[b - i - 1] ^= state_memory[a + i];
				state_memory[a + i] ^= state_memory[b - i - 1];
			}
			break;
		default:
			stop();
			break;
	}
	if (state_memory)
		state_memory[state_sp] = ++ip;

	updateState();
}
let update_interval = undefined;

function run() {

	if (state_running) return;
	console.log(elem_param_stepped.value);

	state_memory = new Uint16Array(32768);
	state_sp = 32765;

	let j = 0;
	for (let i = 0; i < elem_program.value.length; i++) {

		let code = elem_program.value.charCodeAt(i);
		if ('~@#12345678xz.+-:/^%?<>\'*$'.indexOf(elem_program.value[i]) < 0)
			continue;
		state_memory[j++] = code;
	}
	elem_output.value = '';

	state_stepped = elem_param_stepped.checked;
	state_running = true;
	state_input = elem_param_input.value+'\n';
	state_input_position = 0;

	updateState();

	update_interval = setInterval(
		update, 1000 / elem_param_speed.value
	);
	console.log('Started');
}

function stop() {

	if (!state_running) return;

	state_memory = null;
	state_running = false;

	clearInterval(update_interval);
	update_interval = undefined;

	elem_state_running.innerHTML = 'halted';

	console.log('Stopped');
}

function step() {

	if (!state_running || !state_stepped || state_step)
		return;
	state_step = true;
	console.log('Stepped');
}
