import type { Metadata } from "next";
import PageLayout from "../components/PageLayout";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "2026-2027 Team",
  description: "The Hyde Science Olympiad 2026-2027 team page is under construction.",
  alternates: { canonical: "https://scioly.hydeptsa.org/team-2026-2027" },
};

export default function Team20262027() {
  return (
    <PageLayout>
      <section className={styles.card}>
        <div className={styles.icon} aria-hidden="true">🔬</div>
        <p className={styles.season}>2026–2027 Team</p>
        <h1>Under construction</h1>
        <p className={styles.description}>
          We’re preparing for the 2026–2027 season of Hyde Science Olympiad. Check back soon!
        </p>
      </section>
    </PageLayout>
  );
}
