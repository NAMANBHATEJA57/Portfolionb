import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import sample1 from '../assets/Sample 1.png';

// The right-side TOC sections — exactly matching Figma labels
const SECTIONS = [
  { id: 'challenge',  label: 'The Challenge' },
  { id: 'goals',      label: 'Goals & Success Metrics' },
  { id: 'research',   label: 'Research Insights' },
  { id: 'designing',  label: 'Designing the Experience' },
  { id: 'principles', label: 'Design Principles' },
  { id: 'results',    label: 'Results' },
  { id: 'conclusion', label: 'Conclusion' },
];

export default function IdentityCaseStudy() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('challenge');

  useEffect(() => {
    const handleScroll = () => {
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          if (top <= 160 && bottom >= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  return (
    <div className="bg-[#faf7f2] min-h-screen w-full flex flex-col">

      {/* ── Right sidebar TOC — fixed, vertically centered ───────────────────── */}
      <div className="hidden lg:flex fixed right-[40px] top-1/2 -translate-y-1/2 z-50">
        <div className="flex gap-[8px] items-start">
          {/* Progress track */}
          <div className="bg-[rgba(0,0,0,0.08)] rounded-[24px] relative w-[6px] h-[201px] shrink-0">
            <div
              className="absolute bg-[#5e5e5e] rounded-[24px] left-0 w-[6px] transition-all duration-300"
              style={{
                height: `${(SECTIONS.findIndex(s => s.id === activeSection) + 1) / SECTIONS.length * 100}%`,
                top: 0,
                maxHeight: '100%',
              }}
            />
          </div>
          {/* Nav labels */}
          <div className="flex flex-col gap-[16px] items-start w-[160px]">
            {SECTIONS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`font-inter text-[12px] text-left leading-normal w-full transition-colors ${
                  activeSection === id
                    ? 'text-[#1f1f1f] font-semibold'
                    : 'text-[#8c8c8c] hover:text-[#1f1f1f]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content column — centered ───────────────────────────────────── */}
      <div className="flex justify-center px-[20px] lg:px-[40px]">
        <div className="w-full max-w-[800px]">

          {/* ── Content wrapper ──────────────────────────────────────────────── */}
          <div className="flex flex-col items-start w-full py-[80px]">

            {/* ── Top nav ───────────────────────────────────────────────────── */}
            <div className="flex items-center justify-between w-full mb-[32px]">
              <button
                onClick={() => navigate('/work')}
                className="flex items-center gap-[4px] text-[18px] font-medium text-[#5e5e5e] hover:text-[#161618] transition-colors font-inter"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="currentColor"/>
                </svg>
                Home
              </button>
              <button
                onClick={() => navigate('/work')}
                className="flex items-center gap-[4px] text-[18px] font-medium text-[#5e5e5e] hover:text-[#161618] transition-colors font-inter"
              >
                Next Project
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="rotate-180">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="currentColor"/>
                </svg>
              </button>
            </div>

            {/* ── Hero header ───────────────────────────────────────────────── */}
            <div className="flex flex-col gap-[16px] w-full mb-[32px]">
              <h1 className="font-instrument text-[#161618] text-[64px] leading-normal m-0">
                Goodspace AI
              </h1>
              <p className="font-inter font-bold text-[18px] text-[#8c8c8c] m-0">Aug 2024</p>
              <p className="font-inter font-normal text-[20px] text-[#333334] leading-[1.46] m-0">
                Goodspace AI streamlines recruitment with AI-driven tools for instant feedback, efficient screening, and seamless interview scheduling, making hiring faster and improving candidate experiences.
              </p>

              {/* Tags — exact Figma borders and text colors */}
              <div className="flex gap-[8px] items-center flex-wrap">
                <span className="border border-[#2449cc] rounded-full px-[16px] py-[4px] font-[DM_Sans] font-bold text-[16px] text-[#f16767] bg-[#faf7f2]">
                  Product Design
                </span>
                <span className="border border-[#2449cc] rounded-full px-[16px] py-[4px] font-[DM_Sans] font-bold text-[16px] text-[#5d84ff] bg-[#faf7f2]">
                  Website &amp; Mobile Design
                </span>
                <span className="border border-[#2449cc] rounded-full px-[16px] py-[4px] font-[DM_Sans] font-bold text-[16px] text-[#f2a65a] bg-[#faf7f2]">
                  Design Systems
                </span>
              </div>
            </div>

            {/* ── Content sections ─────────────────────────────────────────── */}
            <div className="flex flex-col gap-[32px] w-full">

              {/* Hero image */}
              <img src={sample1} alt="Goodspace AI hero" className="w-full rounded-[12px] object-cover aspect-[1000/562]" />

              {/* ── The Challenge ─────────────────────────────────── */}
              <div id="challenge" className="flex flex-col gap-[16px] w-full scroll-mt-[100px]">
                <h2 className="font-instrument text-[40px] text-[#2f5bff] leading-normal m-0">The Challenge</h2>
                <div className="font-inter font-normal text-[18px] text-[#333334] leading-[24px]">
                  <p className="mb-0">Job search was overwhelming, confusing, and full of friction. A large portion of job seekers applied randomly because platforms failed to guide them. Our research revealed three major gaps:</p>
                  <ul className="list-disc ms-[27px] mb-0 mt-0">
                    <li className="mb-0">Relevance Issues:<br />45% applied to irrelevant roles; 83% applied to roles they were overqualified for.</li>
                    <li className="mb-0">Process Fatigue:<br />54% were frustrated with long, repetitive application flows.</li>
                    <li>Lack of Feedback:<br />17% never received any updates after applying.</li>
                  </ul>
                  <p className="mb-0 mt-0">On the recruiter side, inefficiency was even more visible:</p>
                  <ul className="list-disc ms-[27px] mb-0 mt-0">
                    <li className="mb-0">63% of recruiter time was spent filtering out unqualified applicants.</li>
                    <li className="mb-0">52% felt job platforms didn't pre-filter effectively.</li>
                    <li>Interview drop-offs hovered around 60%.</li>
                  </ul>
                  <p className="mt-0">The opportunity was clear: build an AI-guided, transparent, and confidence-boosting job seeker experience.</p>
                </div>
              </div>

              <img src={sample1} alt="Challenge data" className="w-full rounded-[12px] object-cover aspect-[1000/563]" />
              <img src={sample1} alt="Research slide" className="w-full object-cover aspect-[1000/562]" />

              {/* ── Goals & Success Metrics ───────────────────────── */}
              <div id="goals" className="flex flex-col gap-[16px] w-full scroll-mt-[100px]">
                <h2 className="font-instrument text-[40px] text-[#2f5bff] leading-normal m-0">GOALS &amp; SUCCESS METRICS</h2>
                <div className="font-inter font-normal text-[18px] text-[#333334] leading-normal">
                  <p className="mb-0">We set clear objectives to measure impact:</p>
                  <p className="mb-0">Key Goals</p>
                  <ul className="list-disc ms-[27px] mb-0 mt-0">
                    <li className="mb-0">Improve relevance using skill-based AI matching</li>
                    <li className="mb-0">Reduce drop-offs across the application + interview flow</li>
                    <li className="mb-0">Humanize AI interactions to reduce anxiety</li>
                    <li className="mb-0">Provide transparent feedback at every step</li>
                    <li>Increase recruiter efficiency through automation</li>
                  </ul>
                  <p className="mb-0">Final Impact</p>
                  <ul className="list-disc ms-[27px] mb-0 mt-0">
                    <li className="mb-0">47% faster to complete an application</li>
                    <li className="mb-0">12% lower drop-off rates</li>
                    <li className="mb-0">8% more completed applications</li>
                    <li className="mb-0">~65% less recruiter screening time</li>
                    <li className="mb-0">21% increase in profile completeness</li>
                    <li>38% improvement in skill-match accuracy</li>
                  </ul>
                </div>
              </div>

              <img src={sample1} alt="Goals slide" className="w-full object-cover aspect-[1000/562]" />

              {/* ── Research Insights ─────────────────────────────── */}
              <div id="research" className="flex flex-col gap-[16px] w-full scroll-mt-[100px]">
                <h2 className="font-instrument text-[40px] text-[#2f5bff] leading-normal m-0">RESEARCH INSIGHTS</h2>
                <div className="font-inter font-normal text-[18px] text-[#333334] leading-normal">
                  <p className="mb-0">What Job Seekers Told Us</p>
                  <ul className="list-disc ms-[27px] mb-0 mt-0">
                    <li className="mb-0">"I apply everywhere because I don't know what actually fits me."</li>
                    <li className="mb-0">"AI interviews feel robotic and stressful."</li>
                    <li>"I hate not knowing the status after I apply."</li>
                  </ul>
                  <p className="mb-0">What Recruiters Told Us</p>
                  <ul className="list-disc ms-[27px] mb-0 mt-0">
                    <li className="mb-0">"Filtering resumes manually takes too long."</li>
                    <li>"Most applicants are completely irrelevant."</li>
                  </ul>
                  <p className="mb-0">Patterns We Identified</p>
                  <ul className="list-disc ms-[27px] mt-0">
                    <li className="mb-0">Users needed clarity, not more job listings</li>
                    <li className="mb-0">AI decisions must be explained, not hidden</li>
                    <li>The flow needed structured guidance and emotional tone</li>
                  </ul>
                </div>
              </div>

              <img src={sample1} alt="Research slide A" className="w-full rounded-[12px] object-cover aspect-[1000/562]" />
              <img src={sample1} alt="Research slide B" className="w-full object-cover aspect-[1000/562]" />
              <img src={sample1} alt="Research slide C" className="w-full object-cover aspect-[1000/948]" />
              <img src={sample1} alt="Research slide D" className="w-full object-cover aspect-[1000/625]" />
              <img src={sample1} alt="Research slide E" className="w-full object-cover aspect-[1000/1475]" />

              {/* ── Designing the Experience ──────────────────────── */}
              <div id="designing" className="flex flex-col gap-[16px] w-full scroll-mt-[100px]">
                <h2 className="font-instrument text-[40px] text-[#2f5bff] leading-normal m-0">DESIGNING THE EXPERIENCE</h2>
                <div className="font-inter font-normal text-[18px] text-[#333334] leading-normal whitespace-pre-wrap">
                  <p className="mb-0">1. Dashboard — Direction, Not Just Data</p>
                  <p className="mb-0">The dashboard became a user's command center: profile score, pending interviews, skill-based recommendations, recruiter-viewed statuses, and guided next actions.<br />Impact: +14% DAU, +11% returning users.</p>
                  <p className="mb-0">&nbsp;</p>
                  <p className="mb-0">2. Job Application Page — Clarity Before Action</p>
                  <p className="mb-0">We surfaced job fit upfront with a skill-match meter ("6/8 skills match your profile"), simplified the JD, and added "Add skills" nudges.<br />Impact: +17% apply CTR, –28% bounce.</p>
                  <p className="mb-0">&nbsp;</p>
                  <p className="mb-0">3. AI Shortlister — Transparent, Not Intimidating</p>
                  <p className="mb-0">AI now communicates what it's analyzing, why you were shortlisted/not shortlisted, and what to do next.<br />Impact: +42% shortlist accuracy, –31% negative sentiment.</p>
                  <p className="mb-0">&nbsp;</p>
                  <p className="mb-0">4. AI Interview — Humanized Automation</p>
                  <p className="mb-0">We introduced "Alisha," a friendly AI guide with onboarding steps, equipment checks, captions, and a progress bar.<br />Impact: interview starts 46% → 62%, completions 33% → 39%, satisfaction 3.1 → 4.2.</p>
                  <p className="mb-0">&nbsp;</p>
                  <p className="mb-0">5. Applied Jobs — Full Visibility</p>
                  <p>A timeline of every application step: Applied → Viewed → Shortlisted → Interview → Result.<br />Impact: –14% drop-offs, +19% re-engagement.</p>
                </div>
              </div>

              <img src={sample1} alt="Experience slide A" className="w-full rounded-[12px] object-cover aspect-[1000/760]" />
              <img src={sample1} alt="Experience slide B" className="w-full rounded-[12px] object-cover aspect-[1000/795]" />
              <img src={sample1} alt="Experience slide C" className="w-full rounded-[12px] object-cover aspect-[1000/747]" />
              <img src={sample1} alt="Experience slide D" className="w-full rounded-[12px] object-cover aspect-[1000/2103]" />
              <img src={sample1} alt="Full screens" className="w-full rounded-[12px] object-cover aspect-[1000/3439]" />

              {/* ── Design Principles ────────────────────────────── */}
              <div id="principles" className="flex flex-col gap-[16px] w-full scroll-mt-[100px]">
                <h2 className="font-instrument text-[40px] text-[#2f5bff] leading-normal m-0 capitalize">DESIGN PRINCIPLES</h2>
                <div className="font-inter font-normal text-[18px] text-[#333334] leading-normal">
                  <ul className="list-disc ms-[27px] mt-0">
                    <li className="mb-0">Transparency First: explain AI decisions</li>
                    <li className="mb-0">Reduce Anxiety: clear instructions + progress indicators</li>
                    <li className="mb-0">Skill Intelligence: show fit, not guesswork</li>
                    <li className="mb-0">Guided Navigation: every screen suggests next best action</li>
                    <li>Humanized Tone: supportive, encouraging microcopy</li>
                  </ul>
                </div>
              </div>

              {/* ── Results ──────────────────────────────────────── */}
              <div id="results" className="flex flex-col gap-[16px] w-full scroll-mt-[100px]">
                <h2 className="font-instrument text-[40px] text-[#2f5bff] leading-normal m-0 capitalize">RESULTS</h2>
                <div className="font-inter font-normal text-[18px] text-[#333334] leading-normal">
                  <p className="mb-0">The redesigned experience improved the entire hiring funnel:</p>
                  <ul className="list-disc ms-[54px] mb-0 mt-0">
                    <li className="mb-0">47% faster process</li>
                    <li className="mb-0">12% fewer drop-offs</li>
                    <li className="mb-0">8% more completed applications</li>
                    <li className="mb-0">65% less recruiter screening</li>
                    <li>Strong uplift in trust, engagement, and interview completion</li>
                  </ul>
                  <p>GoodSpace moved from a generic job board to a smart, AI-driven hiring ecosystem.</p>
                </div>
              </div>

              {/* ── Conclusion ───────────────────────────────────── */}
              <div id="conclusion" className="flex flex-col gap-[16px] w-full scroll-mt-[100px]">
                <h2 className="font-instrument text-[40px] text-[#2f5bff] leading-normal m-0 capitalize">CONCLUSION</h2>
                <div className="font-inter font-normal text-[18px] text-[#333334] leading-normal">
                  <p>By blending AI capabilities with human-centred design, we built a job seeker journey that feels clear, guided, and emotionally supportive. This project showed how thoughtful UX can dramatically change outcomes — not just for users, but for the business and the entire hiring pipeline.</p>
                </div>
              </div>

            </div>{/* end content sections */}

            {/* ── Footer ───────────────────────────────────────────────────── */}
            <div className="border-t border-[rgba(47,91,255,0.2)] w-full mt-[48px] pt-[16px] flex flex-col gap-[48px]">
              <div className="flex items-center justify-between pb-[8px]">
                <h3 className="font-instrument text-[40px] text-[#2f5bff] leading-[42px] m-0">Let's Connect</h3>
                <div className="flex gap-[12px] items-center">
                  <a href="#" className="flex items-center gap-[12px] bg-[#2f5bff] text-[#fdfbf8] font-inter font-bold text-[16px] px-[20px] py-[11px] rounded-[12px] hover:opacity-90 transition-opacity">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M14 2H6C4.9 2 4 2.9 4 4v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="white"/></svg>
                    Resume
                  </a>
                  {/* Social icon buttons */}
                  {['in', 'tw', 'dr', 'be'].map((s) => (
                    <a key={s} href="#" className="bg-[rgba(0,0,0,0.04)] p-[15px] rounded-[12px] text-[#5e5e5e] hover:bg-[rgba(0,0,0,0.08)] transition-colors flex items-center justify-center size-[50px] font-inter font-bold text-[12px]">
                      {s}
                    </a>
                  ))}
                </div>
              </div>
              <p className="font-inter font-bold text-[14px] text-[#333334] m-0">© 2026 Designed by NB &amp; Developed by</p>
            </div>

          </div>{/* end content wrapper */}
        </div>{/* end max-w container */}
      </div>{/* end centering wrapper */}

    </div>
  );
}
