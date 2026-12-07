import styles from "./interface.module.css";

export function SkeletonCard({
  variant = "light",
  label = "Loading content",
  className,
  ...props
}) {
  return (
    <div
      role="status"
      aria-label={label}
      {...props}
      data-variant={variant}
      className={[styles.skeleton, className].filter(Boolean).join(" ")}
    >
      <div className={styles.skeletonImage} aria-hidden="true" />
      <div className={styles.skeletonHeading} aria-hidden="true" />
      <div className={styles.skeletonLine} aria-hidden="true" />
      <div className={styles.skeletonShort} aria-hidden="true" />
    </div>
  );
}

export function ImagePlaceholder({
  label = "Image unavailable",
  className,
  ...props
}) {
  return (
    <div {...props} className={[styles.imagePlaceholder, className].filter(Boolean).join(" ")}>
      <span className={styles.placeholderMark} aria-hidden="true">
        <svg viewBox="0 0 110 175">
          <path d="M2.000,127.002L2.000,48.035 M2.000,48.035L20.222,2.000 M20.222,2.000L36.856,57.481 M36.856,57.481L36.856,117.554 M36.856,117.554L20.222,173.000 M20.222,173.000L2.000,127.002 M56.829,145.192L56.829,29.846 M56.829,29.846L81.441,2.000 M81.441,2.000L108.000,35.355 M108.000,35.355L108.000,139.680 M108.000,139.680L81.441,173.000 M81.441,173.000L56.829,145.192 M2.000,127.002L56.829,145.192 M2.000,48.035L56.829,29.846 M20.222,2.000L81.441,2.000 M36.856,57.481L108.000,35.355 M36.856,117.554L108.000,139.680 M20.222,173.000L81.441,173.000" />
        </svg>
      </span>
      <span className={styles.placeholderLabel}>{label}</span>
    </div>
  );
}
