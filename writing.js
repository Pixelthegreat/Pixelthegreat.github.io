const elem_section_list = document.getElementById('section-list');
const elem_section_area = document.getElementById('section-area');
const elem_section_area_paragraph = document.getElementById('section-area-paragraph');

const sections = {
	'general': 'General',
	'fiction': 'Fiction',
	'folklore': 'Folklore',
	'music': 'Music',
	'pitches': 'Pitches',
	'programming': 'Programming',
};

/* Build section list */
let section_list_html = '<ul>';

for (section in sections) {

	var proper_name = sections[section];

	section_list_html += `<li><a href="writing.html?page=${section}/index">${proper_name}</a></li>`;
}

section_list_html += '</ul>';

elem_section_list.innerHTML = section_list_html;

/* Determine page to load */
const url_params = new URLSearchParams(window.location.search);
const page = url_params.get('page');

/* Load markdown page */
if (page !== null) {

	var request = new XMLHttpRequest();

	request.addEventListener('load', () => {
		elem_section_area_paragraph.innerHTML = marked.parse(request.responseText);
	});
	request.open('GET', `writing/${page}.md`, false);
	request.send();
}

/* Setup notes */
const elem_sups = document.getElementsByTagName('sup');
const elem_notes = document.getElementsByClassName('note');

for (let i = 0; i < elem_sups.length; i++) {

	let sup = elem_sups[i];
	let j = sup.innerText-1;

	let note = elem_notes[j];
	note.noteHovered = false;

	sup.innerHTML = `<a href="javascript:void(0)">${sup.innerText}</a>`;

	sup.addEventListener('mouseenter', (e) => {
		if (!note.noteHovered) {
			note.parentElement.style.display = 'block';
			note.parentElement.style.left = `calc(${e.clientX}px - 5mm)`;
			note.parentElement.style.top = `calc(${e.clientY}px - 5mm)`;
		}
		note.noteHovered = true;
	});
	note.parentElement.addEventListener('mouseleave', () => {
		if (note.noteHovered) {
			note.parentElement.style.display = 'none';
		}
		note.noteHovered = false;
	});
}
