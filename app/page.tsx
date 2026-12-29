import { Analytics } from "@vercel/analytics/next";
import { CanonicalHost } from "./components/CanonicalHost";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Flights } from "./components/Flights";
import { Footer } from "./components/Footer";
import { FullProfile } from "./components/FullProfile";
import { Intro, Masthead } from "./components/Masthead";
import { NowPlaying } from "./components/NowPlaying";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { StatesVisited } from "./components/StatesVisited";
import { TvShows } from "./components/TvShows";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { utm_source, utm_content } = await searchParams;
  const compact = utm_source === "ig" && utm_content === "link_in_bio";
  const profile = (
    <>
      <Skills />
      <Education />
      <Experience />
    </>
  );

  return (
    <main className="page">
      <div className="shell">
        <Masthead compact={compact} />
        {compact ? (
          <FullProfile>
            <div className="full-profile__intro">
              <Intro />
            </div>
            {profile}
          </FullProfile>
        ) : (
          profile
        )}
        <Projects />
        <NowPlaying />
        <TvShows />
        <StatesVisited />
        <Flights />
        <Footer />
      </div>
      <CanonicalHost />
      <Analytics />
    </main>
  );
}
