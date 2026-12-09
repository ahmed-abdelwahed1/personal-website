"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

export interface CareerStep {
  jobTitle: string;
  dateRange: string;
  description: string;
  employmentType?: string;
  location?: string;
  isCurrent?: boolean;
  skills?: string[];
}

export interface ExperienceItem {
  order: number;
  company: string;
  location: string;
  dateRange?: string;
  employmentType?: string;
  jobTitle?: string;
  description?: string;
  logo?: string;
  isCrossedOut?: boolean;
  steps?: CareerStep[];
}

function splitLeadIn(paragraph: string): { lead?: string; body: string } {
  const match = paragraph.match(/^([^.:!?\n]{2,55}):\s+(.+)$/);
  if (!match) return { body: paragraph };
  const [, lead, body] = match;
  if (/^https?$/i.test(lead)) return { body: paragraph };
  return { lead, body };
}

function DescriptionBlocks({ text }: { text?: string }) {
  if (!text) return null;
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  return (
    <div className="experience-description-group">
      {paragraphs.map((paragraph, idx) => {
        const { lead, body } = splitLeadIn(paragraph);
        return (
          <p key={idx} className="experience-description">
            {lead ? (
              <>
                <strong className="experience-lead">{lead}:</strong> {body}
              </>
            ) : (
              body
            )}
          </p>
        );
      })}
    </div>
  );
}

export default function ExperienceSection({
  items,
  title = "Experience",
}: {
  items: ExperienceItem[];
  title?: string;
}) {
  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <section className="section" id="experience">
      <div className="container">
        <AnimatedSection variant="fade">
          <h2 className="section-title">{title}</h2>
        </AnimatedSection>

        <div className="content-grid">
          {sorted.map((exp, index) => {
            const steps = exp.steps?.filter((s) => s.jobTitle || s.description) ?? [];
            const hasMultipleSteps = steps.length > 1;

            if (hasMultipleSteps) {
              const companyMeta = [exp.employmentType, exp.location]
                .filter(Boolean)
                .join(" · ");

              return (
                <AnimatedSection
                  key={`${exp.company}-${exp.order}`}
                  delay={index * 0.1}
                  variant="rise"
                >
                  <div
                    className={`card experience-card experience-card--grouped ${
                      exp.isCrossedOut ? "crossed-out" : ""
                    }`}
                  >
                    {exp.logo && (
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        width={200}
                        height={40}
                        className="experience-logo"
                      />
                    )}
                    <div className="experience-header experience-company-header">
                      <div className="experience-info">
                        <h3>{exp.company}</h3>
                        {companyMeta && <p>{companyMeta}</p>}
                      </div>
                      {exp.dateRange && (
                        <span className="experience-date">{exp.dateRange}</span>
                      )}
                    </div>

                    <ol
                      className="experience-steps"
                      aria-label={`Career steps at ${exp.company}`}
                    >
                      {steps.map((step, stepIndex) => {
                        const isCurrent =
                          step.isCurrent ?? /present|الحاضر/i.test(step.dateRange);
                        const isLast = stepIndex === steps.length - 1;
                        const stepMeta = [step.employmentType, step.location]
                          .filter(Boolean)
                          .join(" · ");

                        return (
                          <li
                            key={`${step.jobTitle}-${step.dateRange}-${stepIndex}`}
                            className={`experience-step ${
                              isCurrent ? "experience-step--current" : ""
                            } ${isLast ? "experience-step--last" : ""}`}
                          >
                            <span className="experience-step-rail" aria-hidden="true">
                              <span className="experience-step-dot" />
                              {!isLast && <span className="experience-step-line" />}
                            </span>

                            <div className="experience-step-content">
                              <div className="experience-step-header">
                                <div className="experience-step-title-group">
                                  <h4>{step.jobTitle}</h4>
                                  {stepMeta && (
                                    <p className="experience-step-meta">{stepMeta}</p>
                                  )}
                                </div>
                                {step.dateRange && (
                                  <span className="experience-date">
                                    {step.dateRange}
                                  </span>
                                )}
                              </div>

                              <DescriptionBlocks text={step.description} />

                              {step.skills && step.skills.length > 0 && (
                                <div className="experience-step-skills">
                                  {step.skills.map((skill) => (
                                    <span
                                      key={skill}
                                      className="blog-tag experience-step-skill"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </AnimatedSection>
              );
            }

            const singleStep = steps[0];
            const jobTitle = singleStep?.jobTitle ?? exp.jobTitle ?? "";
            const dateRange = singleStep?.dateRange ?? exp.dateRange ?? "";
            const description = singleStep?.description ?? exp.description ?? "";
            const employmentType = singleStep?.employmentType ?? exp.employmentType;
            const location = singleStep?.location ?? exp.location;
            const skills = singleStep?.skills;
            const subtitle = [
              exp.company,
              employmentType,
              location,
            ]
              .filter(Boolean)
              .join(" - ");

            return (
              <AnimatedSection
                key={`${exp.company}-${jobTitle}-${exp.order}`}
                delay={index * 0.1}
                variant="rise"
              >
                <div
                  className={`card experience-card ${
                    exp.isCrossedOut ? "crossed-out" : ""
                  }`}
                >
                  {exp.logo && (
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} logo — ${jobTitle}`}
                      width={200}
                      height={40}
                      className="experience-logo"
                    />
                  )}
                  <div className="experience-header">
                    <div className="experience-info">
                      <h3>{jobTitle}</h3>
                      <p>{subtitle}</p>
                    </div>
                    {dateRange && (
                      <span className="experience-date">{dateRange}</span>
                    )}
                  </div>
                  <DescriptionBlocks text={description} />
                  {skills && skills.length > 0 && (
                    <div className="experience-step-skills">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="blog-tag experience-step-skill"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
