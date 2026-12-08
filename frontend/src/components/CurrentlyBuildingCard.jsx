import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Network, ShieldCheck, UsersRound } from "lucide-react";
import GlbModelViewer from "./GlbModelViewer.jsx";

const projectUrl = "https://nexora-ovke.onrender.com/";

const features = [
  { icon: ShieldCheck, label: "Trusted LAN access" },
  { icon: UsersRound, label: "Master & Worker roles" },
  { icon: Network, label: "Distributed compute console" },
];

function NexoraInterfacePreview() {
  return (
    <div className="nexora-preview" role="img" aria-label="Preview of Nexora's sign-in interface">
      <div className="nexora-preview__topbar" aria-hidden="true">
        <span />
        <span />
        <span />
        <span className="nexora-preview__address">nexora / console</span>
      </div>
      <div className="nexora-preview__screen">
        <div className="nexora-preview__brand">
          <span className="nexora-preview__mark" aria-hidden="true">N</span>
          <span>NEXORA</span>
        </div>
        <p className="nexora-preview__eyebrow">DISTRIBUTED COMPUTE CONSOLE</p>
        <p className="nexora-preview__welcome">Welcome back.</p>
        <p className="nexora-preview__copy">Sign in to inspect your trusted LAN cluster.</p>
        <span className="nexora-preview__field">Username</span>
        <span className="nexora-preview__field nexora-preview__field--password">Password</span>
        <span className="nexora-preview__button">Open console <ArrowUpRight size={12} aria-hidden="true" /></span>
      </div>
    </div>
  );
}

function NexoraModelGallery() {
  const models = [
    { label: "Grim Reaper", modelUrl: "/models/grim-reaper-5600.glb" },
    { label: "Forest Spirit", modelUrl: "/models/forest-spirit-6207.glb", verticalOffset: -0.55 },
  ];

  return (
    <div className="nexora-model-gallery" aria-label="Featured 3D models">
      {models.map(({ label, modelUrl, verticalOffset }, index) => (
        <figure className="nexora-model-stage" key={modelUrl}>
          <GlbModelViewer label={label} modelUrl={modelUrl} verticalOffset={verticalOffset} />
          <figcaption className="nexora-model-stage__caption">
            <span>0{index + 1}</span>
            <strong>{label}</strong>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function CurrentlyBuildingCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      className="nexora-card group block"
      href={projectUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Explore Nexora, currently in progress. Opens the Nexora website in a new tab."
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="nexora-card__topline">
        <span className="nexora-card__number">03 <span>/ CURRENTLY BUILDING</span></span>
        <span className="nexora-card__status"><span aria-hidden="true" /> IN PROGRESS</span>
      </div>

      <div className="nexora-card__main">
        <div className="nexora-card__story">
          <div className="nexora-card__copy">
            <p className="nexora-card__kicker">TRUSTED CLUSTER CONSOLE</p>
            <h2 className="nexora-card__title">Nexora<span>.</span></h2>
            <p className="nexora-card__subtitle">Distributed compute, closer to home.</p>
            <p className="nexora-card__description">
              A console for signing in to and inspecting a trusted LAN cluster, with Master and Worker
              Operator roles.
            </p>
            <span className="nexora-card__link">
              Explore Project <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
          <NexoraInterfacePreview />
        </div>
        <NexoraModelGallery />
      </div>

      <div className="nexora-card__footer">
        <ul className="nexora-card__features" aria-label="Publicly visible project features">
          {features.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </motion.a>
  );
}

export default CurrentlyBuildingCard;
