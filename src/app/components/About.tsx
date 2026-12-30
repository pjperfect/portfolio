import { motion } from 'motion/react';
import type { Profile } from '@/config/profiles/types';
import { MediaSlideshow } from './MediaSlideshow';
import { profileSlides } from '@/config/media';
import { SectionHeading } from './ui/SectionHeading';
import { fadeUp, staggerContainer, viewportOnce } from './ui/motion';

export function About({ profile }: { profile: Profile }) {
  const [lead, ...rest] = profile.about.paragraphs;
  const slides = profileSlides[profile.id];
  return (
    <section id="about" className="bg-surface px-6 py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="max-w-270 mx-auto"
      >
        <SectionHeading
          title="About Me"
          subtitle={profile.about.subtitle}
          align="left"
          spacing="mb-12"
        />

        <motion.div
          variants={staggerContainer}
          className={`grid grid-cols-1 gap-x-14 gap-y-10 items-start ${
            slides.length > 0 ? 'md:grid-cols-2' : ''
          }`}
        >
          <div className="flex flex-col gap-6">
            <motion.p
              variants={fadeUp}
              className="font-display font-medium text-white text-2xl leading-normal"
            >
              {lead}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              {rest.map((text, i) => (
                <p
                  key={i}
                  className="font-body text-text text-[15px] leading-[1.8] opacity-90"
                >
                  {text}
                </p>
              ))}
            </motion.div>
          </div>

          {/* Stays in view beside the text on wider screens. */}
          {slides.length > 0 && (
            <motion.div variants={fadeUp} className="md:sticky md:top-24">
              <MediaSlideshow key={profile.id} slides={slides} />
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
