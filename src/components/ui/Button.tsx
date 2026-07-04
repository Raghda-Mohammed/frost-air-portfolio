import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

type AsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type AsLink = BaseProps & {
  to: string;
  href?: undefined;
};

type AsAnchor = BaseProps & {
  href: string;
  to?: undefined;
  target?: string;
};

type ButtonProps = AsButton | AsLink | AsAnchor;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-copper-500 text-white hover:bg-copper-600 shadow-sm shadow-copper-500/30 focus-visible:outline-copper-700",
  secondary:
    "bg-navy-800 text-frost-100 hover:bg-navy-700 dark:bg-frost-100 dark:text-navy-900 dark:hover:bg-white",
  ghost:
    "bg-transparent text-navy-800 dark:text-frost-100 border border-navy-300 dark:border-navy-600 hover:border-copper-500 hover:text-copper-600 dark:hover:text-copper-400",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.97] whitespace-nowrap";

export function Button(props: ButtonProps) {
  const { variant = "primary", children, className = "", icon } = props;
  const classes = `${base} ${variantStyles[variant]} ${className}`;

  if ("to" in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {children}
        {icon}
      </Link>
    );
  }

  if ("href" in props && props.href) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.target === "_blank" ? "noopener noreferrer" : undefined}
        className={classes}
        onClick={props.onClick}
      >
        {children}
        {icon}
      </a>
    );
  }

  const { variant: _v, icon: _i, className: _c, children: _ch, ...rest } = props as AsButton;
  return (
    <button className={classes} {...rest}>
      {children}
      {icon}
    </button>
  );
}
