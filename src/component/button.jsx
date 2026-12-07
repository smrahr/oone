import Link from "next/link";
import styles from "./interface.module.css";

export function Button({
  variant = "dark",
  loading = false,
  loadingLabel = "Loading…",
  disabled,
  type = "button",
  className,
  children,
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props["aria-busy"]}
      data-variant={variant}
      className={[styles.button, className].filter(Boolean).join(" ")}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}

export function EditorialLink({ className, ...props }) {
  return <Link {...props} className={[styles.editorial, className].filter(Boolean).join(" ")} />;
}
