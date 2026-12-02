import { useEffect, useState } from 'react';

export interface DeviceCapability {
  isMobile: boolean;
  isLowPower: boolean;
  dpr: number;
  width: number;
}

function compute(): DeviceCapability {
  if (typeof window === 'undefined') {
    return { isMobile: false, isLowPower: false, dpr: 1, width: 1280 };
  }
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const isMobile = width < 768;
  const isLowPower = isMobile || cores <= 4 || (typeof memory === 'number' && memory <= 4);
  const dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.5 : 2);
  return { isMobile, isLowPower, dpr, width };
}

export function useDeviceCapability() {
  const [capability, setCapability] = useState<DeviceCapability>(compute);

  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCapability(compute()));
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return capability;
}
