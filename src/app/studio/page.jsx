import { HomeHeader } from "@/container/home/home-header";
import { StudioJourney } from "@/container/home/studio-journey";
import homeStyles from "@/container/home/home.module.css";
import { ClosePage } from "@/container/pages/page-frame";
import styles from "@/container/pages/pages.module.css";

export const metadata = { title: "Studio — O·One" };

export default function StudioPage() {
  return (
    <div className={`${homeStyles.home} ${styles.studio}`}>
      <HomeHeader studio />
      <main>
        <h1 className={homeStyles.srOnly}>Studio</h1>
        <ClosePage className={styles.studioClose} />
        <StudioJourney />
      </main>
    </div>
  );
}
