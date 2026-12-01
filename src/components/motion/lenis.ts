import type Lenis from "lenis";

// Single shared Lenis instance so other client components (e.g. the mobile
// menu) can pause smooth scrolling without prop drilling.
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;
