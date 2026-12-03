/**
 * Shared motion language (open/close easing presets).
 * Author / Owner: Adarsh Kumar · https://github.com/adarshukumar
 * © 2026 Adarsh Kumar. All rights reserved.
 */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EXIT_EASE: [number, number, number, number] = [0.5, 0, 0.75, 0];

export const panelIn = { opacity: 0, scale: 0.94, y: 26, filter: 'blur(8px)' };
export const panelOut = { opacity: 0, scale: 0.96, y: 16, filter: 'blur(6px)', transition: { duration: 0.26, ease: EXIT_EASE } };
export const panelSettled = { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' };
export const panelTransition = { duration: 0.45, ease: EASE };