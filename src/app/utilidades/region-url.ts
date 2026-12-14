// Convierte el nombre de una región al formato de URL:
// minúsculas, sin tildes y con guiones. «Páramo Alto» → «paramo-alto».
export function regionEnUrl(region: string): string {
  return region
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replaceAll(' ', '-');
}
