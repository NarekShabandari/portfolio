// Mock framer-motion so animations don't break tests.
// Every motion.* element renders as its plain HTML equivalent.
import React from "react";

const motion = new Proxy(
  {},
  {
    get: (_target, tag: string) =>
      // eslint-disable-next-line react/display-name
      React.forwardRef(({ children, ...props }: React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }, ref: React.Ref<HTMLElement>) => {
        const Tag = tag as keyof React.JSX.IntrinsicElements;
        return <Tag ref={ref as never} {...props}>{children}</Tag>;
      }),
  },
);

export { motion };
export const AnimatePresence = ({ children }: { children: React.ReactNode }) => <>{children}</>;
