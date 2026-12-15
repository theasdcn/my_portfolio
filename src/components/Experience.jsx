import React from 'react';
import { Briefcase, MapPin, Calendar, CheckCircle2, Award, Users } from 'lucide-react';
import { EXPERIENCE_DATA, LEADERSHIP_DATA } from '../constants/portfolioData';

export function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <div className="section-header-retro reveal-3d">
          <h2 className="section-title-serif">Experience &amp; Leadership</h2>
        </div>

        <div className="experience-stack">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <article
              key={exp.id}
              className={`exp-editorial-card tilt-card-3d reveal-3d-card delay-${idx + 1}`}
            >
              <div className="tilt-sheen-layer" />
              <div className="edu-card-accent" />

              <div className="exp-card-top">
                <div className="exp-identity-group">
                  <div className={`exp-company-monogram${exp.logo ? ' has-logo' : ''}`}>
                    {exp.logo ? (
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="exp-company-logo-img"
                        draggable={false}
                      />
                    ) : (
                      exp.company
                    )}
                  </div>
                  <div className="exp-title-block">
                    <span className="exp-type-eyebrow">
                      <Briefcase size={12} aria-hidden="true" />
                      {exp.type}
                    </span>
                    <h3 className="exp-role-serif">{exp.role}</h3>
                    <div className="exp-company-meta">
                      <span className="exp-company-name">{exp.company}</span>
                      <span className="exp-meta-dot" aria-hidden="true">&bull;</span>
                      <span className="exp-location-item">
                        <MapPin size={13} aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="exp-badges-col">
                  {exp.status && (
                    <span className="exp-status-pill">
                      <span className="exp-status-dot" aria-hidden="true" />
                      {exp.status}
                    </span>
                  )}
                  <span className="edu-stamp-tag exp-period-tag">
                    <Calendar size={12} aria-hidden="true" />
                    {exp.period}
                  </span>
                </div>
              </div>

              <p className="exp-summary-p">{exp.summary}</p>

              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="exp-highlights-list">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="exp-highlight-item">
                      <CheckCircle2 size={15} className="exp-highlight-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {exp.skills && exp.skills.length > 0 && (
                <div className="exp-skills-row">
                  {exp.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="cert-skill-chip exp-skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Leadership Roles Subsection */}
        {LEADERSHIP_DATA && LEADERSHIP_DATA.length > 0 && (
          <div className="leadership-subsection">
            <div className="leadership-subheading reveal-3d">
              <span className="leadership-subheading-eyebrow">
                <Users size={13} aria-hidden="true" />
                LEADERSHIP &amp; ORGANIZATIONAL ROLES
              </span>
            </div>

            <div className="leadership-grid">
              {LEADERSHIP_DATA.map((lead, idx) => (
                <article
                  key={lead.id}
                  className={`exp-editorial-card leadership-card tilt-card-3d reveal-3d-card delay-${idx + 1}`}
                >
                  <div className="tilt-sheen-layer" />
                  <div className="edu-card-accent" />

                  <div className="leadership-card-top">
                    <div className="leadership-title-group">
                      <span className="exp-type-eyebrow">
                        <Award size={12} aria-hidden="true" />
                        {lead.type}
                      </span>
                      <h3 className="leadership-role-serif">{lead.role}</h3>
                      <div className="exp-company-meta">
                        <span className="exp-company-name">{lead.organization}</span>
                        {lead.context && (
                          <>
                            <span className="exp-meta-dot" aria-hidden="true">&bull;</span>
                            <span>{lead.context}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <span className="edu-stamp-tag exp-period-tag">
                      <Calendar size={12} aria-hidden="true" />
                      {lead.period}
                    </span>
                  </div>

                  <div className="leadership-card-body">
                    <p className="exp-summary-p leadership-summary-p">{lead.summary}</p>

                    {lead.highlights && lead.highlights.length > 0 && (
                      <ul className="exp-highlights-list leadership-highlights-list">
                        {lead.highlights.map((item, i) => (
                          <li key={i} className="exp-highlight-item">
                            <CheckCircle2 size={15} className="exp-highlight-icon" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {lead.skills && lead.skills.length > 0 && (
                    <div className="exp-skills-row">
                      {lead.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="cert-skill-chip exp-skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
