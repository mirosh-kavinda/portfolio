// Remembers the Works filter and scroll position while a project is open.
export const worksPosition = { filter: "all", scrollY: 0 };

export function saveWorksScroll() {
  worksPosition.scrollY = window.scrollY;
}
