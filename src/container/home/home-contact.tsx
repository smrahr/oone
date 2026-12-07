import styles from "./home.module.css";

export function HomeContact() {
  return (
    <section
      id="contact"
      className={`${styles.contact} grid place-content-center text-center`}
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title">
        Got A Project In Mind?
        <br />
        Let’s See It Through Our Vision.
      </h2>
      <a href="mailto:contact@o.one.com">contact@o.one.com</a>
    </section>
  );
}
