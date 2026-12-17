/**
 * Join class names, skipping falsy values.
 */
const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");

export default cn;
