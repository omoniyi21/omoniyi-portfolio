import clsx from "clsx";
import "./section-header.css";

export default function SectionHeader({
    title,
    description,
    action,
    actionHref = "#",
    align = "left",
    className
}) {
    return (
        <header
            className={clsx(
                "section-header",
                `section-header--${align}`,
                className
            )}
        >


            <h2 className="section-header__title">
                {title}
            </h2>

            {description && (
                <p className="section-header__description">
                    {description}
                </p>
            )}

            {action && (
                <a
                    href={actionHref}
                    className="section-header__action"
                >
                    {action}
                </a>
            )}

        </header>
    );
}
