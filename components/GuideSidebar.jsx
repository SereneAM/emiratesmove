'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './GuideSidebar.module.css';

const guides = [
  {
    slug: '/dubai-vs-abu-dhabi',
    title: 'Dubai vs Abu Dhabi: An Honest Cost Comparison',
    thumb: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=200&h=150&fit=crop&q=80',
    live: true,
  },
  {
    slug: '/first-30-days-uae',
    title: 'Your First 30 Days in the UAE: A Checklist',
    thumb: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=200&h=150&fit=crop&q=80',
    live: false,
  },
  {
    slug: '/hidden-costs-uae',
    title: "No Income Tax — But Here's What You Will Pay",
    thumb: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&h=150&fit=crop&q=80',
    live: false,
  },
  {
    slug: '/uae-visa-types',
    title: 'UAE Visa Types: Employment, Freelance & Golden',
    thumb: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=200&h=150&fit=crop&q=80',
    live: false,
  },
  {
    slug: '/best-neighborhoods-families',
    title: 'Best UAE Neighborhoods for Families with Kids',
    thumb: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=200&h=150&fit=crop&q=80',
    live: false,
  },
  {
    slug: '/health-insurance-uae',
    title: 'Health Insurance in the UAE: What It Really Costs',
    thumb: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&h=150&fit=crop&q=80',
    live: false,
  },
];

function GuideCard({ guide }) {
  const [showTooltip, setShowTooltip] = useState(false);

  const inner = (
    <>
      <div className={styles.thumbWrap}>
        <img
          src={guide.thumb}
          alt=""
          className={styles.thumbImg}
          loading="lazy"
        />
        {!guide.live && (
          <div className={styles.comingSoonBadge}>Soon</div>
        )}
      </div>
      <span className={`${styles.cardTitle} ${!guide.live ? styles.cardTitleMuted : ''}`}>
        {guide.title}
      </span>
    </>
  );

  if (guide.live) {
    return (
      <Link href={guide.slug} className={styles.card}>
        {inner}
      </Link>
    );
  }

  return (
    <div
      className={`${styles.card} ${styles.cardDisabled}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={(e) => e.preventDefault()}
    >
      {inner}
      {showTooltip && (
        <div className={styles.tooltip}>Coming soon</div>
      )}
    </div>
  );
}

export default function GuideSidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.label}>Moving Guides</div>
      <div className={styles.list}>
        {guides.map((guide) => (
          <GuideCard key={guide.slug} guide={guide} />
        ))}
      </div>
    </aside>
  );
}
