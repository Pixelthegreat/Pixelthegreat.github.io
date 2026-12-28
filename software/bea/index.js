const elem_tab_window_header = document.getElementsByClassName('tab-window-header')[0];
const elem_tab_content_area = document.getElementsByClassName('tab-content-area')[0];
const elem_tabs = elem_tab_window_header.children;
const elem_code_areas = document.getElementsByClassName('code-area');

const examples = [
	`?Kmodule?R main

?Kuse?R ?Nstd?R::io
?Kuse?R ?Nstd?R::time

?Kpub?R ?Kfunc?R main() {

	?Klet?R colors = [
		?S"?F\\e?R[31m"?R, ?M/* Red */?R
		?S"?F\\e?R[32m"?R, ?M/* Green */?R
		?S"?F\\e?R[33m"?R, ?M/* Yellow */?R
		?S"?F\\e?R[34m"?R, ?M/* Blue */?R
		?S"?F\\e?R[35m"?R, ?M/* Purple */?R
		?S"?F\\e?R[36m"?R, ?M/* Cyan */?R
		?S"?F\\e?R[37m"?R ?M/* White */?R
	]
	?Kfor?R color ?Kin?R colors {
		?Nio?R::println(?S"?F{}?RHello, world!?F\\e?R[39m"?R, color)
		?Ntime?R::sleep(?C1.0?R)
	}
}
`,
	`?Kmodule?R main

?Kuse?R ?Nstd?R::io

?Kpub?R ?Kfunc?R main() {

	?Klet?R buffer = ?Knew?R ?TString?R()
	?Kfor?R i ?Kin?R ?C1?R..?C101?R {

		?Nbuffer?R.clear()
		?Kif?R i % ?C3?R == ?C0?R { ?Nbuffer?R.print(?S"Fizz"?R) }
		?Kif?R i % ?C5?R == ?C0?R { ?Nbuffer?R.print(?S"Buzz"?R) }
		?Kif?R ?Knot?R buffer { ?Nbuffer?R.print(?S"?F{}?R"?R, i) }
		?Nio?R::println(?S"?F{}?R"?R, buffer)
	}
}
`,
	`?Kmodule?R main

?Kuse?R ?Nstd?R::io

?Kfunc?R tryAdd(x: ?TInt?R, y: ?TInt?R) -> ?TResult<Int>?R {

	?Kreturn?R x + y
}

?Kfunc?R doStuff() -> ?TResult<None>?R {

	?Klet?R x = tryAdd(?C10?R, ?C11?R)?? ?M/* Will return if failed */?R
	?Nio?R::println(?S"?F{}?R"?R, x)

	?Kreturn?R ?TNone?R
}

?Kpub?R ?Kfunc?R main() -> ?TResult<None>?R {

	?Klet?R result = doStuff()
	?Kif?R ?Nresult?R.error {
		?Nio?R::println(?S"?F{}?R"?R, error)
	}
	?Kreturn?R result
}
`,
	`?Kmodule?R main

?Kuse?R ?Nstd?R::io

?Kclass?R Vector2 {
	?Kpub?R x: ?TFloat?R
	?Kpub?R y: ?TFloat?R

	?M/*
	 * "!" here means the default implementation:
	 *   Set the x and y fields of the class.
	 */?R
	?Kpub?R ?Kfunc?R init(x: ?TFloat?R, y: ?TFloat?R)!

	?Kimpl?R ?TAdd?R {
		?Kfunc?R add(_other: ?TAdd?R) -> ?TAdd?R {
			?Klet?R other = _other ?Kas?R Vector2
			?Kreturn?R ?Knew?R Vector2(
				?Nthis?R.x + ?Nother?R.x,
				?Nthis?R.y + ?Nother?R.y
			)
		}
	}
}

?Kpub?R ?Kfunc?R main() {

	?Klet?R vec1 = ?Knew?R Vector2(?C1?R, ?C2?R)
	?Klet?R vec2 = ?Knew?R Vector2(?C3?R, ?C4?R)

	?Klet?R vec3 = vec1 + vec2 ?M/* new Vector2(4, 6) */?R
}
`
];

for (let i = 0; i < examples.length; i++)
	examples[i] = fixUp(examples[i]);

for (let i = 0; i < elem_code_areas.length; i++)
	elem_code_areas[i].children[0].innerHTML =
		fixUp(elem_code_areas[i].children[0].innerHTML);

var old_id = 0;
function setTab(id) {

	elem_tab_content_area.innerHTML = `<pre>${examples[id]}</pre>`;

	elem_tabs[old_id].className = '';
	elem_tabs[id].className = 'active';

	old_id = id;
}
setTab(0);
