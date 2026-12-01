import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './tutorials.module.css';

// To open a card, put its page address in "to".
// A card with to: null shows "Coming soon" and is not a link.
const sections = [
  {
    title: 'Web Development',
    items: [
      {name: 'HTML', text: 'Web structure', to: '/docs/html/intro'},
      {name: 'CSS', text: 'Design and layout', to: '/docs/css/intro'},
      {name: 'JavaScript', text: 'Interactivity', to: '/docs/javascript/intro'},
      {name: 'TypeScript', text: 'Safer JavaScript', to: '/docs/typescript/intro'},
      {name: 'Bootstrap', text: 'Ready-made design', to: '/docs/bootstrap/intro'},
      {name: 'Node.js', text: 'JavaScript on the server', to: '/docs/nodejs/intro'},
      {name: 'PHP', text: 'Server-side pages', to: '/docs/php/intro'},
    ],
  },
  {
    title: 'Programming Languages',
    items: [
      {name: 'Python', text: 'Beginner friendly', to: '/docs/python/intro'},
      {name: 'C', text: 'Core skills', to: '/docs/c/intro'},
      {name: 'C++', text: 'Fast and powerful', to: '/docs/cpp/modern-cpp'},
      {name: 'C#', text: 'Apps and games', to: '/docs/csharp/intro'},
      {name: 'Java', text: 'Modern apps', to: null},
      {name: 'Go', text: 'Simple and fast', to: null},
    ],
  },
  {
    title: 'Databases',
    items: [
      {name: 'MySQL', text: 'Store and query data', to: '/docs/mysql/intro'},
    ],
  },
];

function Card({name, text, to}) {
  const inner = (
    <>
      <span className={styles.cardName}>{name}</span>
      <span className={styles.cardText}>{text}</span>
      {to ? (
        <span className={styles.cardGo}>Start learning</span>
      ) : (
        <span className={styles.cardSoon}>Coming soon</span>
      )}
    </>
  );

  if (!to) {
    return <div className={`${styles.card} ${styles.disabled}`}>{inner}</div>;
  }
  return (
    <Link className={styles.card} to={to}>
      {inner}
    </Link>
  );
}

export default function Tutorials() {
  return (
    <Layout title="Tutorials" description="Choose a language and start learning">
      <main className={styles.page}>
        <h1 className={styles.heading}>Choose your tutorial</h1>
        <p className={styles.sub}>
          Pick a language below and start learning at your own pace.
        </p>
        {sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <div className={styles.grid}>
              {section.items.map((item) => (
                <Card key={item.name} {...item} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </Layout>
  );
}