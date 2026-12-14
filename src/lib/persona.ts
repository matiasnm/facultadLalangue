export function normalizarNombre(nombre: string): string {
	return nombre
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/^(lic\.?|dra?\.?|mtr\.?|mg\.?|prof\.?|esp\.?)\s+/i, '')
		.replace(/\s+/g, ' ')
		.trim();
}

export function siglasDe(nombre: string): string {
	const palabras = normalizarNombre(nombre).split(/\s+/).filter(Boolean);
	return palabras.slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join('');
}
