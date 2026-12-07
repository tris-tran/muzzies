// Styles that depend on data (a person's color, a size), set from code: the markup keeps no inline
// styles. Use as an attachment, which runs again when what it reads changes:
//   <span {@attach paint({ "--size": size, background: color })}>
export const paint = (styles) => (el) => {
  for (const [name, value] of Object.entries(styles)) el.style.setProperty(name, value);
};
