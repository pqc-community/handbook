import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

type Node = {title: string; to: string; text: string};

// The two ways in. Each card shows what is inside it, so a first-time reader can choose.
const firstLessons = [
  {title: 'Public-key cryptography', to: '/learn/public-key-cryptography/'},
  {title: 'Signatures and trust', to: '/learn/signatures-and-trust/'},
  {title: 'Quantum threat', to: '/learn/quantum-threat/'},
];

// What the handbook is, shown beside the hero's two ways in. Community comes first: the
// handbook is community-based, and the line links to how to take part. Keep each line a
// reason to rely on the handbook; the About-style questions (who maintains it) belong
// elsewhere. The limit is not a tick: it sits under the list as a hand-off to the risk
// owner (purpose-and-positioning.md, Limit).
const contributeUrl = 'https://github.com/pqc-community/handbook/blob/main/CONTRIBUTING.md';
const facts: {key: string; content: ReactNode}[] = [
  {
    key: 'community',
    content: (
      <>
        Community-based and open source (CC BY-SA): <Link to={contributeUrl}>anyone can contribute</Link>
      </>
    ),
  },
  // Who it serves, not who makes it: open source alone does not rule out a vendor behind it.
  {key: 'vendor-neutral', content: 'Vendor-neutral: no product, sign-up, or advertising'},
  {key: 'sources', content: 'Built mainly from national authorities’ and standards bodies’ publications'},
];

// Why people arrive, each with where to go and one line under it. Keep it to six rows;
// the questions and outcomes themselves live only on Which plan you need. The regulated
// row keeps its exclusion, and the customer row keeps the four questions first: reader
// tests without them sent a small firm and a supplier the wrong way (reader-journey.md).
const starts: {label: string; note: string; to: string}[] = [
  {
    label: 'Our board, or someone else, asked whether we are “ready for quantum”',
    note: 'Four questions tell you which plan you need.',
    to: '/plan/',
  },
  {
    label: 'Customers are sending us post-quantum questionnaires',
    note: 'Answer the four questions first, then answer customers from your register.',
    to: '/plan/program/suppliers/#6-answer-your-own-customers-consistently',
  },
  {
    label: 'We make devices or firmware that check signatures',
    note: 'Start with the firmware and secure boot card, then the four questions.',
    to: '/technology-options/firmware-secure-boot/',
  },
  {
    label: 'We run critical national infrastructure or a service a sector regulator oversees',
    note: 'Specialist advice and your regulator come first. A professional body or data protection authority alone does not count.',
    to: '/plan/#your-plan',
  },
  {
    label: 'This is new to me',
    note: 'Ten short lessons, with no mathematics assumed.',
    to: '/learn/',
  },
  {
    label: 'I need the dates that apply to us',
    note: 'Each authority’s dates, with the audience it names.',
    to: '/plan/#which-dates-apply-to-you',
  },
];

// Reference sections, each naming a few of the pages inside so a returning reader can
// see where to go, then News and analysis for what has changed since their last visit.
// The news card names no dates or posts, so it cannot go stale when the blog is quiet.
const reference: Node[] = [
  {
    title: 'Technology options',
    to: '/technology-options/',
    text: 'A card per technology: TLS, VPN and IPsec, SSH, PKI, code signing, firmware and secure boot, and more.',
  },
  {
    title: 'Standards',
    to: '/standards/',
    text: 'FIPS 203, 204, and 205, government requirements, and migration guides such as the UK NCSC timelines.',
  },
  {
    title: 'Templates',
    to: '/templates/',
    text: 'The register and the other migration records, two worked examples, and the glossary.',
  },
  {
    title: 'News and analysis',
    to: '/news/',
    text: 'Dated authority updates, standards, and deployment milestones, each linked to the handbook pages it affects.',
  },
];

function Box({node, className}: {node: Node; className?: string}) {
  return (
    <Link className={`${styles.box} ${className ?? ''}`} to={node.to}>
      <span className={styles.boxTitle}>{node.title}</span>
      <span className={styles.boxText}>{node.text}</span>
    </Link>
  );
}

// Two columns: the claim, the two ways in and the facts on the left; the situations
// readers arrive with on the right, so a first action is on the first screen.
function Hero() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroMain}>
          <p className={styles.heroLabel}>{siteConfig.title}</p>
          <Heading as="h1" className={styles.heroTitle}>
            Every organization needs a post-quantum migration plan.
          </Heading>
          <p className={styles.heroLead}>
            A large enough quantum computer will break the public-key cryptography in use today, though when one will
            exist is uncertain. For many organizations, suppliers make the changes and the plan is a short list of core
            actions. Some also need a migration program.
          </p>
          <div className={styles.heroActions}>
            <Link className={`button button--lg ${styles.heroButton}`} to="/plan/">
              Find which plan you need
            </Link>
            <Link className={`button button--lg ${styles.heroButton}`} to="/learn/">
              Learn the basics
            </Link>
          </div>
          <ul className={styles.facts}>
            {facts.map((fact) => (
              <li key={fact.key}>{fact.content}</li>
            ))}
          </ul>
          <p className={styles.heroScope}>
            A planning guide, not a formal risk assessment: decisions on risk stay with your organization’s risk owner.
          </p>
        </div>
        <nav className={styles.starts} aria-labelledby="start-from">
          <p className={styles.startsTitle} id="start-from">
            Start from what brought you here
          </p>
          <ul>
            {starts.map((s) => (
              <li key={s.label}>
                <Link to={s.to} className={styles.start}>
                  <span className={styles.startLabel}>{s.label}</span>
                  <span className={styles.startNote}>{s.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Choices() {
  return (
    <section className={`${styles.section} ${styles.choicesSection}`} aria-label="Two ways in">
      <div className="container">
        <div className={styles.choices}>
          <div className={styles.choice}>
            <Heading as="h2" className={styles.choiceTitle}>
              <Link to="/learn/">Learn the basics</Link>
            </Heading>
            <p>Ten short lessons, with no mathematics assumed. Start with:</p>
            <ol className={styles.steps}>
              {firstLessons.map((lesson) => (
                <li key={lesson.to}>
                  <Link to={lesson.to}>{lesson.title}</Link>
                </li>
              ))}
            </ol>
            <p>
              Then what post-quantum means, the new algorithms, hybrid cryptography, standardization, post-quantum in
              real systems, timelines, and crypto-agility. Optional explainers go deeper on topics such as TLS, keys,
              and hash-based signatures.
            </p>
            <p className={styles.choiceNext}>
              <Link to="/learn/public-key-cryptography/">Start the first lesson</Link>
            </p>
          </div>

          <div className={styles.choice}>
            <Heading as="h2" className={styles.choiceTitle}>
              <Link to="/plan/">Plan your migration</Link>
            </Heading>
            <p>Three steps:</p>
            <ol className={styles.steps}>
              <li>
                <strong>Answer four questions</strong> about your data, devices, signatures, and systems.
              </li>
              <li>
                <strong>Follow the core actions</strong> for everything you buy in: in a small organization, a day to
                set up and an hour or two at each review.
              </li>
              <li>
                <strong>Add a program</strong> if a question applied: small for one or two systems, full for
                devices with fixed keys or a larger or regulated estate.
              </li>
            </ol>
            <p className={styles.choiceExamples}>
              Worked examples: <Link to="/templates/examples/stay-on-supplier-updates/">a small agency following the core
              actions</Link> and <Link to="/templates/examples/protect-this-first/">a manufacturer running a full
              program</Link>.
            </p>
            <p className={styles.choiceNext}>
              <Link to="/plan/">Answer the four questions</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reference() {
  return (
    <section className={`${styles.section} ${styles.last}`} aria-labelledby="reference">
      <div className="container">
        <Heading as="h2" id="reference">
          Reference and news
        </Heading>
        <div className={styles.refGrid}>
          {reference.map((node) => (
            <Box key={node.to} node={node} className={styles.ref} />
          ))}
        </div>
      </div>
    </section>
  );
}

const homeTitle = 'PQC Handbook: planning a post-quantum cryptography migration';
const homeDescription =
  'Practical, source-backed guidance for planning, prioritizing and evidencing a post-quantum cryptography migration without specialist cryptography staff.';

// Names the site for search engines (schema.org WebSite).
const websiteData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'PQC Handbook',
  url: 'https://pqchandbook.com/',
  description: homeDescription,
  inLanguage: 'en-US',
};

export default function Home(): ReactNode {
  return (
    <Layout description={homeDescription}>
      <Head>
        <title>{homeTitle}</title>
        <meta property="og:title" content={homeTitle} />
        <script type="application/ld+json">{JSON.stringify(websiteData)}</script>
      </Head>
      <Hero />
      <main>
        <Choices />
        <Reference />
      </main>
    </Layout>
  );
}
