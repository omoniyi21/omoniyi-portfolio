import clsx from "clsx";
import { Icon } from "../icons/Icon";
import { Link } from "react-router-dom";
import "./button.css";

// The site's one arrow rule: right for pages here, up-right for other sites.
const arrowFor = (to, href) => (/^https?:/.test(href || to || "") ? "arrow-up-right" : "arrow-right");

export default function Button({
  children,
  variant = "primary",
  appearance = "default",
  back = false,
  type = "button",
  disabled = false,
  icon = true, // true for the default arrow, an icon name, or false
  className,
  to,
  href,
  ...props
}) {
  const buttonClassName = clsx(
        "button",
        appearance === "portfolio" ? "button--portfolio" : "surface--stroke",
        {
            "button--primary": variant === "primary",
            "surface--celestial": variant === "primary" && appearance !== "portfolio",

            "button--secondary":
                variant === "secondary",

            "button--ghost":
                variant === "ghost",
        },
        className
      );

  const arrow = icon && (
    <Icon name={typeof icon === "string" ? icon : back ? "arrow-left" : arrowFor(to, href)}
      size={18} strokeWidth={appearance === "portfolio" ? 1.25 : 1.5} className="button__icon" />
  );

  const content = (
      <span className="button__content">
        {back && arrow}
        <span className="button__label">{children}</span>

        {!back && arrow}
      </span>
  );

  if (to) {
    return (
      <Link to={to} className={buttonClassName} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={buttonClassName}
        {...(appearance === "portfolio" && /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={buttonClassName}
      {...props}
    >
      {content}
    </button>
  );
}
