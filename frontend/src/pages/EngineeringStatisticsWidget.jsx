import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { engineeringStatisticsData } from "./engineeringStatisticsData.js";

function AnimatedCount({ value, isVisible }) {
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, (current) => String(Math.round(current)).padStart(2, "0"));
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    if (prefersReducedMotion) {
      count.set(value);
      return undefined;
    }

    const controls = animate(count, value, { duration: 1.1, ease: "easeOut" });
    return () => controls.stop();
  }, [count, isVisible, prefersReducedMotion, value]);

  return <motion.span>{roundedCount}</motion.span>;
}

function StatisticCard({ card, index, onNavigateToOption }) {
  const cardRef = useRef(null);
  const isVisible = useInView(cardRef, { once: true, amount: 0.3 });
  const Icon = card.icon;
  const isNumeric = typeof card.value === "number";

  return (
    <motion.button
      ref={cardRef}
      type="button"
      className="stats-card group flex min-h-52 w-full flex-col rounded-2xl p-5 text-left sm:p-6"
      aria-label={`${card.label}. ${card.description}`}
      initial={{ opacity: 0, y: 12 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.38, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      onClick={(event) => onNavigateToOption(card.destination, event)}
    >
      <span className="flex w-full items-center justify-between">
        <span className="stats-card__icon grid h-12 w-12 place-items-center rounded-xl">
          <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <ArrowUpRight className="stats-card__open-icon" size={17} aria-hidden="true" />
      </span>
      <span className={`stats-card__value${isNumeric ? "" : " stats-card__value--text"}`}>
        {isNumeric ? <AnimatedCount value={card.value} isVisible={isVisible} /> : card.value}
        {card.suffix && <span className="stats-card__suffix">{card.suffix}</span>}
      </span>
      <span className="stats-card__label">{card.label}</span>
      <span className="stats-card__description">{card.description}</span>
    </motion.button>
  );
}

function EngineeringStatisticsWidget({ onNavigateToOption }) {
  return (
    <section className="engineering-statistics-widget mt-7 space-y-5" aria-label="Engineering statistics dashboard">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {engineeringStatisticsData.cards.map((card, index) => (
          <StatisticCard
            card={card}
            index={index}
            key={card.id}
            onNavigateToOption={onNavigateToOption}
          />
        ))}
      </div>

      <motion.section
        className="stats-panel p-4 sm:p-5"
        aria-labelledby="engineering-focus-title"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
      >
        <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="stats-panel__heading" id="engineering-focus-title">Engineering Focus</h2>
          <span className="stats-panel__eyebrow">FOCUS AREAS</span>
        </header>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {engineeringStatisticsData.focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                className="stats-focus-chip flex items-center gap-3 px-4 py-4"
                key={area.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.32, delay: index * 0.05 }}
              >
                <span className="stats-focus-chip__icon">
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>{area.label}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      <motion.section
        className="stats-panel p-4 sm:p-5"
        aria-labelledby="engineering-journey-title"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
      >
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="stats-panel__heading" id="engineering-journey-title">Engineering Journey</h2>
          <a
            className="stats-view-journey inline-flex items-center gap-1.5"
            href="/engineering-journey"
            onClick={(event) => {
              event.preventDefault();
              onNavigateToOption("06", event);
            }}
          >
            View Full Journey
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </header>
        <div className="stats-timeline-scroll overflow-x-auto">
          <div className="stats-timeline" role="list" aria-label="Engineering journey timeline">
            {engineeringStatisticsData.journey.map((stage, index) => (
              <motion.div
                className="stats-timeline__step"
                key={stage}
                role="listitem"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <span className="stats-timeline__label">{stage}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </section>
  );
}

export default EngineeringStatisticsWidget;
