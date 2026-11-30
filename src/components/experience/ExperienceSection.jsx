import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TimelineItem } from '@/components/education/EducationSection';

const TIMELINE = [
  {
    period: 'Sep – Oct 2024',
    label: 'Internship · Remote',
    institution: 'MotionCut — Python Programmer Intern',
    detail: 'Wrote Python modules for data-processing and automation workflows, and debugged and refactored older scripts to make them more reliable.',
    color: '#2563EB',
    current: false,
  },
  {
    period: '2026',
    label: 'Hackathon',
    institution: 'Virtusa Jatayu Season 6',
    detail: 'Qualified for Round 2 with Scribe108, an offline voice clinical-notes app for emergency responders.',
    subDetail: 'Hackathon in progress',
    color: '#2563EB',
    current: true,
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section
      id="experience"
      ref={ref}
      style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid var(--border-line)' }}
    >
      <div className="max-w-layout mx-auto px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest block mb-3" style={{ color: '#2563EB', letterSpacing: '0.1em' }}>
            03 — Experience
          </span>
          <h2 className="font-heading font-bold" style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            letterSpacing: '-0.04em',
            color: 'var(--text-primary)',
          }}>
            Experience &amp; Achievements
          </h2>
        </motion.div>

        <div className="relative" style={{ paddingLeft: '32px' }}>
          <motion.div
            style={{
              position: 'absolute',
              left: 0,
              top: '12px',
              width: '1px',
              background: 'var(--border-line)',
              transformOrigin: 'top',
            }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1, height: '100%' } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="flex flex-col">
            {TIMELINE.map((item, i) => (
              <TimelineItem key={item.institution} item={item} index={i} inView={inView} isLast={i === TIMELINE.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
