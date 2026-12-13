import type { ComponentProps } from 'react';
import type { MDXComponents } from 'mdx/types';
import { Flow, Step } from '@/components/Flow';
import { MdxLink } from '@/components/MdxLink';
import { Photo } from '@/components/Photo';
import { Translation } from '@/components/Translation';

export const mdxComponents: MDXComponents = {
  Flow,
  Step,
  Photo,
  hr: () => <hr className='my-8' />,
  h1: props => <h1 className='text-lg leading-relaxed text-foreground my-2 font-bold' {...props} />,
  h2: props => <h2 className='text-[16px] leading-relaxed text-foreground my-2 font-semibold' {...props} />,
  h3: props => <h3 className='text-sm leading-relaxed text-foreground my-1' {...props} />,
  p: props => <p className='text-sm leading-relaxed text-muted-foreground mb-4' {...props} />,
  a: MdxLink,
  em: props => <span className='italic' {...props} />,
  strong: props => <span className='font-semibold' {...props} />,
  ul: props => <ul className='list-disc ml-4 my-2' {...props} />,
  li: props => <li className='body-copy' {...props} />,
  code: props => <code className='bg-muted px-1 rounded' {...props} />,
  Es: (props: ComponentProps<'div'>) => <Translation lang='es' {...props} />,
  En: (props: ComponentProps<'div'>) => <Translation lang='en' {...props} />,
  Note: Translation
};
