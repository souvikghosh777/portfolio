import { useEffect, useRef, useState } from "react";
import "./styles.css";
import AchievementsPage, { definition as achievementsDefinition } from "./pages/AchievementsPage.jsx";
import AIResearchLabPage, { definition as aiResearchLabDefinition } from "./pages/AIResearchLabPage.jsx";
import CurrentlyBuildingPage, { definition as currentlyBuildingDefinition } from "./pages/CurrentlyBuildingPage.jsx";
import EngineeringJourneyPage, { definition as engineeringJourneyDefinition } from "./pages/EngineeringJourneyPage.jsx";
import EngineeringStatisticsPage, { definition as engineeringStatisticsDefinition } from "./pages/EngineeringStatisticsPage.jsx";
import FeaturedProjectsPage, { definition as featuredProjectsDefinition } from "./pages/FeaturedProjectsPage.jsx";
import { getPortfolioProject } from "./data/portfolioProjects.js";
import GitHubActivityPage, { definition as githubActivityDefinition } from "./pages/GitHubActivityPage.jsx";
import LatestExperimentsPage, { definition as latestExperimentsDefinition } from "./pages/LatestExperimentsPage.jsx";
import TechnologyUniversePage, { definition as technologyUniverseDefinition } from "./pages/TechnologyUniversePage.jsx";

const pageDefinitions = [
  { ...engineeringStatisticsDefinition, Component: EngineeringStatisticsPage },
  { ...currentlyBuildingDefinition, Component: CurrentlyBuildingPage },
  { ...featuredProjectsDefinition, Component: FeaturedProjectsPage },
  { ...aiResearchLabDefinition, Component: AIResearchLabPage },
  { ...engineeringJourneyDefinition, Component: EngineeringJourneyPage },
  { ...achievementsDefinition, Component: AchievementsPage },
  { ...technologyUniverseDefinition, Component: TechnologyUniversePage },
  { ...githubActivityDefinition, Component: GitHubActivityPage },
  { ...latestExperimentsDefinition, Component: LatestExperimentsPage },
];

const options = [
  { id: "01", path: "/", title: "Personal Profile", description: "Name, 3D model, introduction" },
  ...pageDefinitions.map(({ Component, ...definition }) => definition),
];

function getPageIdFromPath(pathname) {
  const option = options.find((item) => item.path === pathname);
  if (option) {
    return option.id !== "01" ? option.id : null;
  }

  const caseStudyPrefix = `${featuredProjectsDefinition.path}/`;
  if (pathname.startsWith(caseStudyPrefix)) {
    const projectSlug = pathname.slice(caseStudyPrefix.length);
    return getPortfolioProject(projectSlug) ? featuredProjectsDefinition.id : null;
  }

  return null;
}

const shardPolygons = [
  "50% 50%, 0 0, 40% 0",
  "50% 50%, 40% 0, 72% 0, 65% 36%",
  "50% 50%, 65% 36%, 100% 0, 100% 42%",
  "50% 50%, 100% 42%, 100% 74%, 67% 67%",
  "50% 50%, 67% 67%, 100% 74%, 100% 100%, 56% 100%",
  "50% 50%, 56% 100%, 24% 100%, 37% 66%",
  "50% 50%, 37% 66%, 0 100%, 0 58%",
  "50% 50%, 0 58%, 0 0, 40% 0",
  "50% 50%, 40% 0, 65% 36%, 67% 67%, 37% 66%",
];

const shardOffsets = [
  [-125, -95, -18],
  [-55, -135, 14],
  [72, -125, 22],
  [140, -40, 18],
  [135, 95, 25],
  [40, 140, -14],
  [-80, 130, -22],
  [-145, 35, -16],
  [5, 20, 38],
];

const introVideoUrl = new URL("../assets/intro.mp4", import.meta.url).href;
const homeVideoUrl = new URL("../assets/home-background.mp4", import.meta.url).href;

function App() {
  const [isHome, setIsHome] = useState(false);
  const [introFallback, setIntroFallback] = useState(null);
  const [backgroundStatus, setBackgroundStatus] = useState("");
  const [activePageId, setActivePageId] = useState(() => getPageIdFromPath(window.location.pathname));
  const [selectedOption, setSelectedOption] = useState(() => getPageIdFromPath(window.location.pathname));
  const [isShattering, setIsShattering] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isWaterTransitioning, setIsWaterTransitioning] = useState(false);
  const [waterDropOrigin, setWaterDropOrigin] = useState({ x: "50%", y: "50%" });
  const introVideoRef = useRef(null);
  const homeVideoRef = useRef(null);
  const dashboardTriggerRef = useRef(null);
  const shatterTimeoutRef = useRef(null);
  const waterTransitionTimeoutRef = useRef(null);

  useEffect(() => {
    const video = introVideoRef.current;
    if (!video) {
      return undefined;
    }

    video.muted = true;
    const playback = video.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(() => setIntroFallback("blocked"));
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (!isHome) {
      return undefined;
    }

    const video = homeVideoRef.current;
    if (!video) {
      return undefined;
    }

    const playback = video.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(() => {
        setBackgroundStatus("The background animation could not be played.");
      });
    }
    return undefined;
  }, [isHome]);

  useEffect(() => () => {
    window.clearTimeout(shatterTimeoutRef.current);
    window.clearTimeout(waterTransitionTimeoutRef.current);
  }, []);

  useEffect(() => {
    if (!isDashboardOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsDashboardOpen(false);
        dashboardTriggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isDashboardOpen]);

  useEffect(() => {
    const handlePopState = () => {
      const pageId = getPageIdFromPath(window.location.pathname);
      setActivePageId(pageId);
      setSelectedOption(pageId);
      setIsDashboardOpen(false);
      startWaterTransition(window.innerWidth / 2, window.innerHeight / 2);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function retryIntro() {
    const video = introVideoRef.current;
    if (!video) {
      return;
    }

    video.muted = true;
    setIntroFallback(null);
    const playback = video.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(() => setIntroFallback("error"));
    }
  }

  function continueToHome() {
    introVideoRef.current?.pause();
    setIsHome(true);
  }

  function handleIntroClick(event) {
    if (event.target instanceof Element && event.target.closest(".fallback button")) {
      return;
    }

    continueToHome();
  }

  function triggerShatter() {
    if (isShattering) {
      return;
    }

    setIsShattering(true);
    shatterTimeoutRef.current = window.setTimeout(() => {
      setIsShattering(false);
    }, 1100);
  }

  function startWaterTransition(clientX, clientY) {
    const x = clientX || window.innerWidth / 2;
    const y = clientY || window.innerHeight / 2;
    setWaterDropOrigin({
      x: `${(x / window.innerWidth) * 100}%`,
      y: `${(y / window.innerHeight) * 100}%`,
    });
    setIsWaterTransitioning(true);
    window.clearTimeout(waterTransitionTimeoutRef.current);
    waterTransitionTimeoutRef.current = window.setTimeout(() => {
      setIsWaterTransitioning(false);
    }, 700);
  }

  function navigateToOption(optionId, event) {
    const option = options.find((item) => item.id === optionId);
    if (!option) {
      return;
    }

    if (window.location.pathname !== option.path) {
      window.history.pushState({ pageId: option.id }, "", option.path);
    }

    setActivePageId(option.id === "01" ? null : option.id);
    setSelectedOption(option.id);
    setIsDashboardOpen(false);
    startWaterTransition(event?.clientX, event?.clientY);
  }

  function navigateToProjectCaseStudy(projectSlug, event) {
    const project = getPortfolioProject(projectSlug);
    const option = options.find((item) => item.id === featuredProjectsDefinition.id);
    if (!project || !option) {
      console.error(`Unable to open the "${projectSlug}" project case study.`);
      return;
    }

    const path = `${option.path}/${project.slug}`;
    if (window.location.pathname !== path) {
      window.history.pushState({ pageId: option.id }, "", path);
    }

    setActivePageId(option.id);
    setSelectedOption(option.id);
    setIsDashboardOpen(false);
    startWaterTransition(event?.clientX, event?.clientY);
  }

  function handleDashboardClick(event) {
    const option = event.target instanceof Element
      ? event.target.closest(".dashboard__option")
      : null;

    if (option) {
      navigateToOption(option.dataset.optionId, event);
      return;
    }

    setIsDashboardOpen(false);
  }

  function handleHomeClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest(".dashboard__option, .dashboard__trigger")) {
      return;
    }

    setIsDashboardOpen(false);
  }

  function handleDashboardKeyDown(event) {
    if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      triggerShatter();
    }
  }

  const appClassName = isHome ? "app is-home" : "app";
  const activePage = pageDefinitions.find((page) => page.id === activePageId);
  const ActivePageComponent = activePage?.Component;
  const pageTransitionClassName = isWaterTransitioning ? "page-transition-shell is-water-revealing" : "page-transition-shell";
  const pageTransitionStyle = {
    "--water-drop-x": waterDropOrigin.x,
    "--water-drop-y": waterDropOrigin.y,
  };

  return (
    <div className={appClassName}>
      <section
        className="intro"
        aria-label="Portfolio introduction. Click or tap anywhere to continue to home."
        aria-hidden={isHome}
        onClick={handleIntroClick}
      >
        <video
          ref={introVideoRef}
          className="intro__video"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onEnded={continueToHome}
          onError={() => setIntroFallback("error")}
        >
          <source src={introVideoUrl} type="video/mp4" />
        </video>
        {introFallback && (
          <div className="fallback" aria-live="polite">
            <span>
              {introFallback === "blocked"
                ? "Autoplay was blocked. Tap to start the intro."
                : "The intro could not be played."}
            </span>
            <button type="button" onClick={introFallback === "blocked" ? retryIntro : continueToHome}>
              {introFallback === "blocked" ? "Play intro" : "Continue to home"}
            </button>
          </div>
        )}
      </section>

      <main
        className="home"
        aria-label={activePage ? `${activePage.title} page` : "Portfolio home"}
        aria-hidden={!isHome}
        onClick={handleHomeClick}
      >
        <video
          ref={homeVideoRef}
          className="home__background"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onError={() => setBackgroundStatus("The background animation could not be loaded.")}
        >
          <source src={homeVideoUrl} type="video/mp4" />
        </video>
        <div className="home__shade" aria-hidden="true" />
        <div className="dashboard-widget">
          <button
            ref={dashboardTriggerRef}
            className="dashboard__trigger"
            type="button"
            aria-label={isDashboardOpen ? "Close dashboard options" : "Open dashboard options"}
            aria-expanded={isDashboardOpen}
            aria-controls="dashboard"
            onClick={() => setIsDashboardOpen((open) => !open)}
          >
            <span className="sr-only">Dashboard options</span>
            <span className="dashboard__trigger-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
          <section
            className={isShattering ? "dashboard is-shattering" : "dashboard"}
            id="dashboard"
            hidden={!isDashboardOpen}
            tabIndex={0}
            aria-labelledby="dashboard-title"
            onClick={handleDashboardClick}
            onKeyDown={handleDashboardKeyDown}
          >
            <div className="dashboard__content">
              <header className="dashboard__header">
                <div className="dashboard__brand">
                  <span className="dashboard__mark" aria-hidden="true" />
                  <h1 id="dashboard-title">Dashboard</h1>
                </div>
                <span className="dashboard__eyebrow">CHOOSE AN OPTION</span>
              </header>

              <div className="dashboard__options" role="group" aria-label="Choose a portfolio option">
                {options.map((option) => (
                  <button
                    className="dashboard__option"
                    key={option.id}
                    type="button"
                    aria-pressed={selectedOption === option.id}
                    data-option-id={option.id}
                  >
                    <span className="dashboard__option-index">{option.id}</span>
                    <span className="dashboard__option-copy">
                      <span className="dashboard__option-title">{option.title}</span>
                      <span className="dashboard__option-description">{option.description}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="dashboard__shards" aria-hidden="true">
              {shardPolygons.map((polygon, index) => {
                const [x, y, rotation] = shardOffsets[index];
                return (
                  <span
                    className="dashboard__shard"
                    key={polygon}
                    style={{
                      clipPath: `polygon(${polygon})`,
                      "--x": `${x}px`,
                      "--y": `${y}px`,
                      "--rotation": `${rotation}deg`,
                    }}
                  />
                );
              })}
            </div>
          </section>
        </div>

        {activePage && ActivePageComponent ? (
          <ActivePageComponent
            key={activePage.id}
            isWaterTransitioning={isWaterTransitioning}
            waterDropOrigin={waterDropOrigin}
            onBackToProfile={(event) => navigateToOption("01", event)}
            onNavigateToOption={(optionId, event) => navigateToOption(optionId, event)}
            onViewProjectCaseStudy={navigateToProjectCaseStudy}
          />
        ) : (
          <div
            className={`home__layout ${pageTransitionClassName}`}
            key="personal-profile"
            style={pageTransitionStyle}
          >
            <section className="profile-hero" aria-labelledby="profile-name">
              <div className="profile-hero__copy">
                <h1 className="profile-hero__name" id="profile-name">
                  <span className="profile-hero__name-first">Souvik</span>{" "}
                  <span>Ghosh</span>
                </h1>
                <h2 className="profile-hero__headline">Building Beyond Boundaries.</h2>
                <p className="profile-hero__designation">
                  Computer Science Engineer <span>|</span> Full-Stack Developer <span>|</span> AI/ML Enthusiast <span>|</span> Systems Developer
                </p>
                <div className="profile-hero__introduction">
                  <p>
                    Hi, I&apos;m Souvik Ghosh. I&apos;m a Computer Science and Engineering student passionate about building intelligent software systems, exploring artificial intelligence, experimenting with language models, and developing distributed computing solutions.
                  </p>
                  <p>
                    I enjoy going beyond conventional development — understanding how technology works internally and transforming innovative ideas into practical applications.
                  </p>
                </div>
                <div className="profile-hero__actions">
                  <button type="button" className="profile-hero__action profile-hero__action--primary" onClick={(event) => navigateToOption("04", event)}>
                    Explore My Projects
                  </button>
                  <button type="button" className="profile-hero__action" onClick={(event) => navigateToOption("06", event)}>
                    My Engineering Journey
                  </button>
                  <a className="profile-hero__action profile-hero__action--resume" href="/resume.pdf" download="Souvik-Ghosh-Resume.pdf">
                    Download Resume
                  </a>
                </div>
              </div>
              <div className="profile-hero__visual">
                <div className="profile-hero__visual-grid" aria-hidden="true" />
                <div className="profile-hero__visual-orbit profile-hero__visual-orbit--one" aria-hidden="true" />
                <div className="profile-hero__visual-orbit profile-hero__visual-orbit--two" aria-hidden="true" />
                <img
                  className="profile-hero__portrait"
                  src="/images/souvik-portrait.png"
                  alt="Portrait of Souvik Ghosh"
                />
              </div>
            </section>
          </div>
        )}
        <p className="background-status" role="status" aria-live="polite">{backgroundStatus}</p>
      </main>
    </div>
  );
}

export default App;
