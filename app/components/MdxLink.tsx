import type { ComponentProps } from 'react';
import { Link } from 'react-router';

const isInternal = (href: string) => href.startsWith('/');

export const MdxLink = ({ href = '', children }: ComponentProps<'a'>) =>
  isInternal(href) ? (
    <Link to={href} className='text-link'>
      {children}
    </Link>
  ) : (
    <a href={href} target='_blank' rel='noopener noreferrer' className='text-link'>
      {children}
    </a>
  );
