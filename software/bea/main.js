function fixUp(text) {

	let output = '';
	for (let i = 0; i < text.length; i++) {

		if (text[i] == '?') {

			let indicator = text[++i];
			if (indicator == 'K')
				indicator = '<span class="keyword">';
			else if (indicator == 'N')
				indicator = '<span class="namespace">';
			else if (indicator == 'S')
				indicator = '<span class="string">';
			else if (indicator == 'C')
				indicator = '<span class="number">';
			else if (indicator == 'T')
				indicator = '<span class="type">';
			else if (indicator == 'M')
				indicator = '<span class="comment">';
			else if (indicator == 'F')
				indicator = '<span class="special">';
			else if (indicator == 'R')
				indicator = '</span>';
			else if (indicator == 'A') {

				let s = '';
				while (text[++i] != ';')
					s += text[i];
				indicator = `<a href="${s}">`;
			}
			else if (indicator == 'a')
				indicator = '</a>';

			output += indicator;
		}
		else if (text[i] == '<')
			output += '&lt;';
		else if (text[i] == '>')
			output += '&gt;';
		else output += text[i];
	}
	return output;
}
