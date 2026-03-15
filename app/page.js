'use client';

import Calculator from './Calculator';
import GuideSidebar from '../components/GuideSidebar';

export default function Home() {
  return (
    <>
      <style>{`
        .page-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
          max-width: 1060px;
          margin: 0 auto;
          align-items: start;
        }
        .page-grid > .sidebar-col {
          padding-top: 80px; /* clears the sticky header */
        }
        @media (max-width: 860px) {
          .page-grid {
            grid-template-columns: 1fr;
          }
          .page-grid > .sidebar-col {
            order: 2;
            padding: 0 20px 40px;
          }
        }
      `}</style>
      <div className="page-grid">
        <div className="sidebar-col">
          <GuideSidebar />
        </div>
        <div>
          <Calculator />
        </div>
      </div>
    </>
  );
}
