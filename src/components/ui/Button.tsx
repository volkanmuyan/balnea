import { ReactNode } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({
  children, href, onClick, variant = 'primary', className, type = 'button'
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center px-8 py-3 font-medium transition-all duration-200 rounded-sm text-sm tracking-wide';
  const variants = {
    primary: 'bg-balnea-blue hover:bg-balnea-blueDark text-white',
    secondary: 'border border-white/50 hover:border-white text-white',
    outline: 'border-b-2 border-balnea-blue text-balnea-blue hover:text-balnea-blueDark',
    ghost: 'text-balnea-blue hover:text-balnea-blueDark',
  };

  const classes = clsx(base, variants[variant], className);

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
