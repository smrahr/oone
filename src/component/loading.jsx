import styles from "./interface.module.css";

const rayEndpoints = [-80, -10, 55, 95, 135, 175, 215, 280, 350];

export function FanLoader({ label = "Loading", className, ...props }) {
  return (
    <div role="status" aria-label={label} {...props} className={[styles.fan, className].filter(Boolean).join(" ")}>
      <svg viewBox="0 0 270 160" aria-hidden="true">
        {rayEndpoints.map((x, index) => (
          <path
            key={x}
            d={`M135 7 L${x} 155`}
            pathLength={1}
            style={{ "--ray-delay": `${index * 35}ms` }}
          />
        ))}
      </svg>
    </div>
  );
}

export function ProgressLoader({ label = "Loading", className, ...props }) {
  return (
    <div role="progressbar" aria-label={label} {...props} className={[styles.progress, className].filter(Boolean).join(" ")}>
      <span aria-hidden="true" />
    </div>
  );
}
