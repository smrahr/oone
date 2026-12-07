import { HomeHeader } from "@/container/home/home-header";
import { StudioJourney } from "@/container/home/studio-journey";
import homeStyles from "@/container/home/home.module.css";
import { ClosePage } from "@/container/pages/page-frame";
import styles from "@/container/pages/pages.module.css";
import { getMessages, pageMetadata } from "@/i18n/messages";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata(locale, getMessages(locale).nav.studio, "/studio");
}

export default async function StudioPage({ params }) {
  const { locale } = await params;
  const messages = getMessages(locale);

  return (
    <div className={`${homeStyles.home} ${styles.studio}`}>
      <HomeHeader locale={locale} labels={messages.nav} studio />
      <main>
        <h1 className={homeStyles.srOnly}>{messages.nav.studio}</h1>
        <ClosePage locale={locale} label={messages.frame.close} className={styles.studioClose} />
        <StudioJourney label={messages.studio.preview} />
      </main>
    </div>
  );
}
