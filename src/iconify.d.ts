/// <reference types="react" />

import { DetailedHTMLProps, HTMLAttributes } from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        icon?: string;
        width?: string | number;
        height?: string | number;
        strokeWidth?: string | number;
        class?: string;
        flip?: string;
        rotate?: string;
        color?: string;
        inline?: boolean;
        ariaLabel?: string;
      };
    }
  }
}
