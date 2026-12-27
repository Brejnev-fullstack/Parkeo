import "./Badge.css";

export default function Badge({
  children,
  variant = "success",
  size = "medium",
}) {
  const className = ["badge", `badge--${variant}`, `badge--${size}`].join(" ");

  return <span className={className}>{children}</span>;
}
