import { ArrowUpRight, Check, Copy, Github, Globe, Instagram, Linkedin, Mail } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { SectionShell } from '../components/SectionShell';
import { contactChannels } from '../data/exploring';
import { EASE_EDITORIAL, SPRING_SNAPPY, VIEWPORT_ITEM } from '../motion/presets';
import { ContactChannel } from '../types/content';
import './ContactSection.css';

function renderChannelIcon(icon: ContactChannel['icon']) {
  const props = { size: 17, strokeWidth: 1.75 };
  switch (icon) {
    case 'mail':
      return <Mail {...props} />;
    case 'linkedin':
      return <Linkedin {...props} />;
    case 'github':
      return <Github {...props} />;
    case 'instagram':
      return <Instagram {...props} />;
    case 'globe':
    default:
      return <Globe {...props} />;
  }
}

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <SectionShell
      id="contact"
      indexLabel="07 / Connect"
      title="Contact"
      subtitle="Reach out for collaborations, web projects, or thoughtful conversations."
    >
      <motion.p
        className="contact-lead"
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ITEM}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      >
        Whether you want to discuss a web project, collaborate on a learning build, or simply
        connect, feel free to reach out through any of the channels below.
      </motion.p>

      <div className="contact-list">
        {contactChannels.map((channel, idx) => {
          const isExternal = channel.href?.startsWith('http');
          const cleanEmail = channel.href?.startsWith('mailto:')
            ? channel.href.replace('mailto:', '')
            : channel.displayValue;

          return (
            <motion.div
              key={channel.id}
              className="contact-row"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ITEM}
              transition={{
                duration: 0.46,
                delay: prefersReduced ? 0 : idx * 0.06,
                ease: EASE_EDITORIAL,
              }}
            >
              <div className="contact-row__left">
                <motion.span
                  className="contact-row__icon"
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT_ITEM}
                  transition={{
                    ...SPRING_SNAPPY,
                    delay: prefersReduced ? 0 : idx * 0.06 + 0.08,
                  }}
                >
                  {renderChannelIcon(channel.icon)}
                </motion.span>
                <div>
                  <div className="contact-row__label">{channel.label}</div>
                  <div className="contact-row__value">{channel.displayValue}</div>
                  {channel.note && <p className="contact-row__note">{channel.note}</p>}
                </div>
              </div>

              <div className="contact-row__actions">
                {channel.isPlaceholder && !channel.href ? (
                  <span className="badge badge--placeholder">Editable Placeholder</span>
                ) : (
                  <>
                    {channel.id === 'email' && channel.href && (
                      <motion.button
                        type="button"
                        className="contact-link"
                        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                        onClick={() => handleCopy(channel.id, cleanEmail)}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copiedId === channel.id ? (
                            <motion.span
                              key="copied"
                              className="contact-link__inner"
                              initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.88 }}
                              transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                            >
                              <Check size={14} strokeWidth={1.75} />
                              <span>Copied</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              className="contact-link__inner"
                              initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.88 }}
                              transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                            >
                              <Copy size={14} strokeWidth={1.75} />
                              <span>Copy</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    )}

                    {channel.href && (
                      <motion.a
                        href={channel.href}
                        className="contact-link"
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        whileHover={prefersReduced ? undefined : { y: -1 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      >
                        <span>{channel.id === 'email' ? 'Send Email' : 'Visit'}</span>
                        <ArrowUpRight size={14} strokeWidth={1.75} className="contact-link__arrow" />
                      </motion.a>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}
