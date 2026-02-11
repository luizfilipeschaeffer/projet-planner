import "vite/client";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "iconify-icon": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        icon?: string;
        width?: number | string;
        height?: number | string;
        class?: string;
        flip?: string;
        rotate?: string;
        color?: string;
        inline?: boolean;
      };
    }
  }
}

export {};
