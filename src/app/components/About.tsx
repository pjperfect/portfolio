import { motion } from 'motion/react';
import type { Profile } from '@/config/profiles/types';
import { SectionHeading } from './ui/SectionHeading';
import { fadeUp, staggerContainer, viewportOnce } from './ui/motion';

export function About({ profile }: { profile: Profile }) {
  const [lead, ...rest] = profile.about.paragraphs;
  return (
    <section id="about" className="bg-surface py-16 md:py-20">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="max-w-[clamp(80rem,84vw,96rem)] mx-auto px-6 w-full"
      >
        <SectionHeading
          title="About Me"
          subtitle={profile.about.subtitle}
          align="left"
          spacing="mb-12"
        />

        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 gap-y-10 items-start"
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

        </motion.div>
      </motion.div>
    </section>
  );
}
