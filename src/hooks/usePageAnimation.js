export const usePageAnimation = {
  initial: { opacity: 0, y: 25 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -25 },
  transition: { duration: 0.6, ease: "easeOut" },
};
