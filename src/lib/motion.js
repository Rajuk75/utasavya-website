'use client';

import { useLayoutEffect, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export const motionAllowed = '(prefers-reduced-motion: no-preference)';
export const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export { gsap, ScrollTrigger };

