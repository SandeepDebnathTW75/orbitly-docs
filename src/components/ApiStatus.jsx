import React from 'react';
import styles from './ApiStatus.module.css';

const LABELS = {
  beta: 'Beta',
  ga: 'Generally available',
  deprecated: 'Deprecated',
};

/**
 * Shows the support status of an API or SDK feature.
 * Usage in MDX: <ApiStatus status="beta" since="2.4" />
 */
export default function ApiStatus({ status, since }) {
  const label = LABELS[status] ?? status;
  return (
    <div className={`${styles.badge} ${styles[status] ?? ''}`} role="note" aria-label={`API status: ${label}`}>
      <strong>{label}</strong>
      {since && <span> since {since}</span>}
    </div>
  );
}
