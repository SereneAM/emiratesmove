'use client';

import Link from 'next/link';
import styles from './page.module.css';

function RentRow({ label, dubai, abuDhabi }) {
  return (
    <div className={styles.rentRow}>
      <span className={styles.rentLabel}>{label}</span>
      <span className={styles.rentDubai}>{dubai}</span>
      <span className={styles.rentAbuDhabi}>{abuDhabi}</span>
    </div>
  );
}

export default function DubaiVsAbuDhabiPage() {
  return (
    <>
      {/* Nav */}
      <nav className={styles.nav}>
        <Link href="/" className={styles.navLogo}>
          <span className={styles.navLogoIcon}>🇦🇪</span>
          UAE Relocation Calculator
        </Link>
        <Link href="/" className={styles.navBack}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to calculator
        </Link>
      </nav>

      <article className={styles.article}>
        <div className={styles.kicker}>Cost of Living</div>
        <h1 className={styles.title}>Dubai vs Abu Dhabi: An Honest Comparison for 2026</h1>
        <p className={styles.subtitle}>
          Verified rental figures, real job market differences, and the stuff comparison articles usually leave out.
        </p>

        <div className={styles.meta}>
          <span>Updated March 2026</span>
          <span className={styles.sep}>·</span>
          <span>9 min read</span>
          <span className={styles.sep}>·</span>
          <span className={styles.badge}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            Figures verified
          </span>
        </div>

        {/* Hero */}
        <img
          className={styles.heroImg}
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&h=675&fit=crop&q=80"
          alt="Aerial view of UAE skyline at golden hour"
        />

        {/* Body */}
        <div className={styles.body}>
          <p className={styles.lead}>
            Everyone asks this question before they&rsquo;ve packed a suitcase, and most of the advice online gets it wrong. People treat it like picking a team. It&rsquo;s not. It&rsquo;s about figuring out what kind of life you actually want — and what you can realistically afford.
          </p>

          <p>
            Both cities are world-class. Both have excellent infrastructure, zero income tax, and year-round sunshine. The differences show up in the details: what you&rsquo;ll pay for a two-bedroom apartment, how you&rsquo;ll get to work, and whether the social scene matches your energy. Here&rsquo;s what actually matters when you&rsquo;re committing real money to a move.
          </p>

          {/* ——— RENT ——— */}
          <h2>Rent is where the gap hits hardest</h2>

          <p>
            Housing will be the single largest line item in your UAE budget regardless of which city you choose. But Abu Dhabi consistently offers more space for less money. The gap has narrowed slightly as Abu Dhabi&rsquo;s rental market heated up through 2025, but it remains meaningful — especially for families.
          </p>

          <div className={styles.photoPair}>
            <figure className={styles.photoFigure}>
              <img src="https://images.unsplash.com/photo-1622015663319-e97e697503ee?w=600&h=450&fit=crop&q=80" alt="Modern apartment interior in Dubai Marina" loading="lazy" />
              <figcaption className={styles.photoCaption}>Dubai Marina apartment</figcaption>
            </figure>
            <figure className={styles.photoFigure}>
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=450&fit=crop&q=80" alt="Spacious living room in Abu Dhabi" loading="lazy" />
              <figcaption className={styles.photoCaption}>Al Reem Island, Abu Dhabi</figcaption>
            </figure>
          </div>

          <div className={styles.rentCard}>
            <h3 className={styles.rentCardTitle}>Monthly Rent Comparison (AED)</h3>
            <div className={styles.rentCardSource}>
              Based on Bayut, Property Finder, and DMCC data as of early 2026. Ranges reflect central/desirable areas, not city-wide averages.
            </div>

            <div className={styles.rentHeader}>
              <span></span>
              <span>Dubai</span>
              <span>Abu Dhabi</span>
            </div>

            <RentRow label="Studio" dubai="5,000–7,500" abuDhabi="3,300–5,800" />
            <RentRow label="1-bed apartment" dubai="7,000–10,000" abuDhabi="5,000–8,000" />
            <RentRow label="2-bed apartment" dubai="9,500–16,500" abuDhabi="6,500–11,500" />
            <RentRow label="3-bed villa" dubai="12,000–20,000" abuDhabi="8,000–16,000" />
            <RentRow label="Utilities (avg.)" dubai="800–1,500" abuDhabi="600–1,200" />
          </div>

          <p>
            A one-bedroom in Dubai Marina, Downtown, or JBR runs AED 7,000–10,000 monthly. The equivalent in Abu Dhabi — Al Reem Island, Saadiyat, or the Corniche area — falls between AED 5,000 and 8,000. That AED 2,000–3,000 monthly difference adds up to AED 24,000–36,000 over a year.
          </p>

          <p>
            For families renting three-bedroom villas, Abu Dhabi offers options from around AED 95,000/year in areas like Khalifa City and Al Reef, up to AED 190,000 in more established communities. Dubai&rsquo;s equivalent — Arabian Ranches, Damac Hills, Jumeirah — starts higher and climbs faster.
          </p>

          <div className={styles.callout}>
            <strong className={styles.calloutLabel}>Worth knowing</strong>
            Rental growth across both cities is moderating into 2026 after several years of sharp increases. Industry analysts expect mid-single-digit growth, down from the double-digit surges of 2024–2025. New supply — particularly in areas like JVC in Dubai — is giving tenants more negotiating leverage.
          </div>

          {/* ——— SCHOOLS ——— */}
          <h2>Schools and childcare: the family factor</h2>

          <p>
            If you have children, this section might matter more than rent. Preschool and nursery fees in Abu Dhabi run roughly 30–40% lower than comparable options in Dubai. International school tuition is also generally 10–20% more affordable in the capital, though premium schools on Saadiyat Island are an exception.
          </p>

          <p>
            Both cities have a strong selection of international curricula — British, American, IB, and Indian boards are widely available. Waitlists at top-tier schools exist in both emirates, so if schooling is a priority, start your applications early and factor in registration fees (typically AED 500–2,000 non-refundable).
          </p>

          {/* ——— JOBS ——— */}
          <h2>The job market decides for most people</h2>

          <figure className={styles.singlePhoto}>
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=675&fit=crop&q=80" alt="DIFC financial district buildings in Dubai" loading="lazy" />
            <figcaption className={styles.singlePhotoCaption}>Dubai&rsquo;s DIFC — the financial hub of the region</figcaption>
          </figure>

          <p>
            For many expats, this is actually the simplest part of the decision. Where the work is dictates where you live.
          </p>

          <p>
            Dubai dominates in finance (especially DIFC), technology, media, hospitality, real estate, and entrepreneurship. The freezone ecosystem is vast, and the networking culture is active. If you&rsquo;re freelancing, consulting, or building something, Dubai has the infrastructure and the audience.
          </p>

          <p>
            Abu Dhabi&rsquo;s economy leans toward oil and gas, government, energy, defence, healthcare, and education. ADNOC and Mubadala are major employers. Contracts tend to be more stable, and compensation packages for senior professionals often include housing allowances, annual flights, and schooling support — benefits that are less commonly offered in Dubai&rsquo;s private sector.
          </p>

          <div className={styles.callout}>
            <strong className={styles.calloutLabel}>Remote workers</strong>
            If you&rsquo;re location-independent, this becomes a lifestyle choice rather than a career one. Both emirates offer freelance visas and remote work permits. Dubai has more coworking spaces and a larger community of digital nomads. Abu Dhabi is quieter but significantly cheaper for the same quality of life.
          </div>

          {/* ——— TRANSPORT ——— */}
          <h2>Getting around</h2>

          <div className={styles.photoPair}>
            <figure className={styles.photoFigure}>
              <img src="https://images.unsplash.com/photo-1597659840241-37e2b4b0a7c6?w=600&h=450&fit=crop&q=80" alt="Dubai Metro train" loading="lazy" />
              <figcaption className={styles.photoCaption}>Dubai Metro</figcaption>
            </figure>
            <figure className={styles.photoFigure}>
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=450&fit=crop&q=80" alt="Wide highway in Abu Dhabi" loading="lazy" />
              <figcaption className={styles.photoCaption}>Abu Dhabi Corniche Road</figcaption>
            </figure>
          </div>

          <p>
            Dubai has the stronger public transport network by a wide margin. The Metro, Tram, and an expanding bus system make car-free living possible — challenging in some areas, but possible. A monthly Nol card costs around AED 350.
          </p>

          <p>
            Abu Dhabi is built for cars. Roads are wide, traffic is lighter than Dubai, but public transport is limited to a bus network that most residents don&rsquo;t rely on. The Hafilat bus pass runs about AED 95/month, but if you&rsquo;re moving to Abu Dhabi, budget for a personal vehicle. It&rsquo;s not really optional.
          </p>

          <p>
            Fuel prices across the UAE are among the lowest in the region, and both cities have well-maintained road networks. Salik (Dubai&rsquo;s road toll system) adds AED 4 per gate crossing — a small but steady cost that commuters should factor in.
          </p>

          {/* ——— HIDDEN STUFF ——— */}
          <h2>The stuff nobody puts in comparison articles</h2>

          <p>
            Abu Dhabi feels smaller in a way that can be either comforting or claustrophobic depending on your personality. You&rsquo;ll run into the same people at the same places. Some expats love that sense of community. Others get restless within a year.
          </p>

          <p>
            Dubai has the opposite dynamic — it&rsquo;s massive and fast-moving, and building genuine friendships takes deliberate effort. You can live there for months and still feel like a tourist if you&rsquo;re not intentional about putting down roots.
          </p>

          <p>
            Abu Dhabi&rsquo;s municipality fees and utility deposits tend to be slightly lower. But Dubai has more competitive pricing for gyms, coworking spaces, dining, and entertainment — simply because there&rsquo;s more competition among providers.
          </p>

          <p>
            Weekend culture is different too. Dubai&rsquo;s restaurant scene is enormous and constantly evolving. Abu Dhabi&rsquo;s is growing — especially around Saadiyat and Yas Island — but it&rsquo;s still a fraction of the scale. Many Abu Dhabi residents drive to Dubai on weekends, which is a perfectly normal thing to do.
          </p>

          {/* ——— VERDICT ——— */}
          <h2>So, which one?</h2>

          <div className={styles.verdictGrid}>
            <div className={styles.verdictDubai}>
              <h4>Consider Dubai if…</h4>
              <p>You&rsquo;re early in your career, single or coupled without kids, working in finance/tech/media, and you want energy, options, and a fast pace. You&rsquo;re okay paying a premium for convenience and variety.</p>
            </div>
            <div className={styles.verdictAD}>
              <h4>Consider Abu Dhabi if…</h4>
              <p>You&rsquo;re moving with a family, prioritising savings, or value a quieter routine. Your industry is based here, or you&rsquo;re remote and want the best dirham-to-square-metre ratio in the country.</p>
            </div>
          </div>

          <p>
            The honest answer is that plenty of people live in Abu Dhabi and spend weekends in Dubai, or commute between the two. They&rsquo;re 90 minutes apart by car, connected by an excellent highway. It doesn&rsquo;t have to be permanent. Pick the city that fits your budget and your job, settle in, and adjust from there.
          </p>

          {/* ——— CTA ——— */}
          <div className={styles.ctaBand}>
            <p>Ready to crunch the numbers for your move?</p>
            <Link href="/" className={styles.ctaBtn}>
              Try the Relocation Calculator →
            </Link>
          </div>

          {/* ——— DISCLAIMER ——— */}
          <div className={styles.disclaimer}>
            <p>
              <strong>⚠ Disclaimer:</strong> All rental figures and cost estimates in this article are based on publicly available market data from sources including Bayut, Property Finder, DMCC, and industry reports from Cushman &amp; Wakefield, JLL, and Cavendish Maxwell, as of early 2026. These are approximate ranges and may vary based on specific location, building, furnishing status, and market conditions at the time of your search. This content is for informational purposes only and does not constitute financial, legal, or real estate advice. Readers should verify current prices through licensed real estate agents and official sources before making any commitments.
            </p>
            <p style={{ marginTop: 8 }}>
              Spot something outdated or inaccurate?{' '}
              <a href="mailto:feedback@emiratesmove.com?subject=Dubai%20vs%20Abu%20Dhabi%20Article%20-%20Feedback">
                Let us know →
              </a>
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
