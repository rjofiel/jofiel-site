import type { ComponentProps } from 'react';

export const Translation = (props: ComponentProps<'div'>) => (
  <div className='-mt-2 mb-6 opacity-60 [&_li]:text-xs [&_p]:mb-2 [&_p]:text-xs' {...props} />
);
