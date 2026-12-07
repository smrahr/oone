import Image from "next/image";
import styles from "./home.module.css";

export function HomeHeader() {
  return (
    <header
      className={`${styles.header} fixed inset-x-0 top-0 z-5 flex h-18 items-center justify-between md:h-[90px]`}
    >
      <a href="#top" className={styles.brand} aria-label="O·One home">
        <Image
          src="/oone/logo.svg"
          width={140}
          height={58}
          alt="O·One — Omni One"
          unoptimized
        />
      </a>
    </header>
  );
}
