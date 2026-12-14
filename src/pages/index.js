import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

const CARDS = [
  { title: 'Quick start', text: 'Connect a gateway and stream your first reading in about 10 minutes.', to: '/docs/guides/gateway-quick-start' },
  { title: 'Guides', text: 'Install, calibrate, and troubleshoot Orbitly Edge devices.', to: '/docs/guides/install' },
  { title: 'Devices API', text: 'OpenAPI 3.1 reference, built from the spec in this repository.', href: 'api/devices/' },
  { title: 'Sensor SDK (C)', text: 'Doxygen reference generated from the SDK header comments.', href: 'sdk/c/index.html' },
  { title: 'Release notes', text: 'What changed in 2.4, with upgrade steps.', to: '/docs/release-notes' },
  { title: 'How these docs are built', text: 'Branching, reviews, CI checks, and publishing for this repository.', to: '/docs/contributing/docs-workflow' },
];

function Card({ title, text, to, href }) {
  const staticHref = useBaseUrl(href ?? '/');
  const inner = (
    <>
      <h3>{title}</h3>
      <p>{text}</p>
    </>
  );
  // Static files (API and SDK reference) are not React routes, so they use a plain link.
  return href ? (
    <a className="card-link" href={staticHref}>{inner}</a>
  ) : (
    <Link className="card-link" to={to}>{inner}</Link>
  );
}

export default function Home() {
  return (
    <Layout title="Home" description="Developer documentation for the fictitious Orbitly Edge platform">
      <header className="hero hero--orbitly">
        <div className="container">
          <h1 className="hero__title">Build on Orbitly Edge</h1>
          <p className="hero__subtitle">
            Guides, API reference, and SDK reference for connecting industrial sensors to the Orbitly cloud.
          </p>
          <Link className="button button--warning button--lg" to="/docs/intro">Get started</Link>
          <a className="button button--secondary button--lg" href={useBaseUrl('api/devices/')}>Explore the API</a>
          <p className="sample-note" style={{ marginTop: '1.5rem' }}>
            Portfolio sample: Orbitly Edge is a fictitious product. All names, data, and URLs are for illustration only.
          </p>
        </div>
      </header>
      <main className="container">
        <div className="cards">
          {CARDS.map((c) => <Card key={c.title} {...c} />)}
        </div>
      </main>
    </Layout>
  );
}
