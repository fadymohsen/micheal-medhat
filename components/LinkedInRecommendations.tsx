'use client';

import { useState } from 'react';

const recommendations = [
  {
    name: 'Amal A.',
    role: 'Marketing & Advertising @ InterMark Network | Certified Digital Marketing Professional',
    relationship: 'Same team · December 2024',
    quote:
      'Michael is a dynamic creative director who turns ideas into stunning visuals. Leads teams with passion and drives innovative campaigns. Transforms brands through strategic creativity. We went together through successful and buzzing campaigns because of his dedication, hard working and brilliant ideas. ALWAYS OUT OF THE BOX.',
  },
  {
    name: 'Sherry Sherif',
    role: 'Creative Team Lead — Copy Based / Songwriter',
    relationship: 'Reported to Michael directly · May 2021',
    quote:
      "I've worked with Michael for a year and having dealt with many managers throughout my work experience made me see how Michael is talented as a leader and a manager with a creative vision. He has a wide knowledge and is very patient while dealing with his team. He never gives up and has a solution to every upcoming problem, besides his ability to come up with a creative idea in a short time — crazy ideas just pop up while you speak. He's very dedicated to work and passionate about what he does. That's why I really enjoyed working in his team, learned a lot from him, and would surely recommend anyone to work with him.",
  },
  {
    name: 'Mariam Selim',
    role: 'Mazora Senior Group Brand Manager at Globe International · Reported directly to CEO',
    relationship: 'Different teams · October 2021',
    quote:
      'I would like to thank Michael not for the level of ownership as he has been showing, yet he always shows a role model in dedication with the same passion and enthusiasm to deliver a winning project. He is a role model in dedication, passion, enthusiasm, ownership and commitment.',
  },
  {
    name: 'Omar Al-arnosy',
    role: 'CMO at Roboost',
    relationship: 'Same team · June 2021',
    quote:
      'Michael is a strategic, creative thinker with a strong work ethic who consistently pushed the team toward better ideas. His contribution was clearly valuable, and I wholeheartedly recommend him for creative-director roles.',
  },
  {
    name: 'Sara Badaoui',
    role: 'Brand Director at almatar | المطار',
    relationship: 'Different teams · April 2020',
    quote:
      'It is a pleasure working with Michael for around 9 months now. Michael is extremely creative, innovative and hardworking. I\'ve never heard Michael say "This is not applicable" or "This won\'t happen". Michael always finds a way to exceed expectations. Keep up the great work!',
  },
  {
    name: 'Amr Kamal',
    role: 'Managing Director at Outofzfox',
    relationship: 'Direct manager · October 2022',
    quote:
      'Michael was consistently passionate and invested special effort in every project he touched. He presented ideas professionally and had a rare ability to bring out the creativity in those around him.',
  },
  {
    name: 'Waleed Faizy',
    role: 'Creative Director · Head of Media Production, Creative Technology, AI Filmmaking & Interactive Experiences',
    relationship: 'Collaborated on shared projects · November 2021',
    quote:
      'Hardworking, creative, and highly dedicated — Michael is exactly the kind of collaborator you want on a project. I am confident he will be a strong asset to any organisation he joins.',
  },
  {
    name: 'Mohamed Youssef',
    role: 'UI/UX Design Lead, IxDF',
    relationship: 'Senior colleague · ~3 years at InterMark Network · March 2020',
    quote:
      'Michael is one of the most creative minds I have worked alongside. His humor, broad knowledge, and ability to connect seemingly unrelated ideas make him exceptional at Creative and Art Direction. A natural leader and a genuine team player.',
  },
];

export default function LinkedInRecommendations() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + recommendations.length) % recommendations.length);
  const next = () => setActive((a) => (a + 1) % recommendations.length);

  const rec = recommendations[active];

  return (
    <div className="li-recs">
      <div className="li-recs-header">
        <svg className="li-logo" viewBox="0 0 24 24" fill="currentColor" aria-label="LinkedIn">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
        <span className="li-recs-label">LinkedIn Recommendations</span>
      </div>

      <div className="li-card">
        <blockquote className="li-quote">&ldquo;{rec.quote}&rdquo;</blockquote>
        <div className="li-author">
          <strong className="li-name">{rec.name}</strong>
          <span className="li-role">{rec.role}</span>
          <span className="li-rel">{rec.relationship}</span>
        </div>
      </div>

      <div className="li-controls">
        <button className="li-arrow" onClick={prev} aria-label="Previous recommendation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className="li-dots">
          {recommendations.map((_, i) => (
            <button
              key={i}
              className={`li-dot${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Go to recommendation ${i + 1}`}
            />
          ))}
        </div>
        <button className="li-arrow" onClick={next} aria-label="Next recommendation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <p className="li-counter">
        {active + 1} / {recommendations.length}
      </p>
    </div>
  );
}
