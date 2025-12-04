"use client";

import BannerSection from "./BannerSection";
import ProfileHeader from "./ProfileHeader";
import ContentSection from "./ContentSection";
import ContentParagraph from "./ContentParagraph";
import SectionBorder from "./SectionBorder";
import Reachout from "./Reachout";
import CallToAction from "./CallToAction";
import { Reveal } from "./Reveal";
import DiagonalPattern from "./DiagonalPattern";
import TechStackMarquee from "./TechStackMarquee";

export default function NewHeroSection() {
  return (
    <div
      className="min-h-screen transition-colors duration-300 relative"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      <div className="relative mx-auto max-w-4xl">
        {/* Diagonal Patterns */}
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />

        {/* Main Content */}
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          {/* Banner Section */}
          <Reveal delay={0.1}>
            <BannerSection
              bannerImage="/banner.png"
              quote="Code • Create • Innovate • Repeat"
            />
          </Reveal>

          {/* Profile Header */}
          <Reveal delay={0.2}>
            <ProfileHeader
              name="Soumen Mondal"
              age="21"
              title="Full-Stack Developer • Engineer"
              profileImage="/profile_image.jpg"
              socialLinks={{
                twitter: "https://x.com/soumendotcom",
                github: "https://github.com/TheSoumenMondal",
                linkedin: "https://www.linkedin.com/in/soumen-mondal/",
                resume: "https://drive.google.com/file/d/1JLkDAcnBYZklqu8lRUJ0a4aE9F1TeHvn/view?usp=drive_link",
              }}
            />
          </Reveal>

          {/* Content Prose */}
          <div className="prose dark:prose-invert max-w-none">
            <div className="text-base">
              {/* Current Role Section */}
              <Reveal delay={0.1}>
                <ContentSection
                  subtitle="Full-stack Developer | Software Engineer"
                  title=""
                  className="mt-6"
                >
                  <div></div>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              {/* About Section */}
              <Reveal delay={0.1}>
                <ContentSection className="pb-6 sm:pb-8 pt-4 sm:pt-6 px-2 sm:px-0">
                  <ContentParagraph className="mb-2 text-base sm:text-lg font-(family-name:--font-ubuntu)">
                    <span className="font-medium dark:text-white text-black">
                      I&apos;m a passionate developer
                    </span>{" "}
                    who loves building innovative solutions. From crafting
                    beautiful user interfaces to architecting robust backend
                    systems, I thrive on turning ideas into reality. My focus is
                    on creating products that make a difference.
                  </ContentParagraph>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              {/* Tech Stack Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 pb-4 sm:pb-6">
                    <TechStackMarquee />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Technical Contributions */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="font-(family-name:--font-instrument-serif) text-base sm:text-xl mb-3 opacity-50 mt-4 sm:mt-6 px-4">
                    What I Do
                  </h2>
                  <div className="px-4 space-y-3 sm:space-y-4 dark:text-white/70 text-black/70 pb-4 sm:pb-6 font-(family-name:--font-merriweather)">
                    <ContentParagraph className="text-sm sm:text-base">
                      <span className="font-medium dark:text-white text-black">
                        Building end-to-end solutions
                      </span>{" "}
                      with modern technologies. From React and Next.js on the
                      frontend to Node.js and databases on the backend, I create
                      complete applications that users love.
                    </ContentParagraph>
                    <ContentParagraph className="text-sm sm:text-base">
                      <span className="font-medium dark:text-white text-black">
                        Passionate about clean code
                      </span>{" "}
                      and best practices. I believe in writing maintainable,
                      scalable code that stands the test of time.
                    </ContentParagraph>
                    <ContentParagraph className="text-sm sm:text-base">
                      I enjoy{" "}
                      <span className="font-semibold text-black dark:text-white">
                        algorithmic challenges and systems design
                      </span>{" "}
                      that require deep thinking, clear trade-offs, and
                      measurable results.
                    </ContentParagraph>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* call to action*/}
              <Reveal delay={0.1}>
                <div className="px-4 sm:px-0">
                  <CallToAction />
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Reachout Section */}
              <Reveal delay={0.1}>
                <div className="mt-4 sm:mt-6">
                  <Reachout
                    title="Let's connect"
                    subtitle="Find me on these platforms"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
