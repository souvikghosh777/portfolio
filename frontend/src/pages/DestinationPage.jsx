function DestinationPage({
  id,
  title,
  description,
  isWaterTransitioning,
  waterDropOrigin,
  onBackToProfile,
  backLabel = "Back to Personal Profile",
  className = "",
  hideSectionIndex = false,
  sideVisual,
  children,
}) {
  const transitionClassName = isWaterTransitioning ? "page-transition-shell is-water-revealing" : "page-transition-shell";

  return (
    <section
      className={`destination-page ${className} ${transitionClassName}`}
      style={{
        "--water-drop-x": waterDropOrigin.x,
        "--water-drop-y": waterDropOrigin.y,
      }}
      aria-labelledby="destination-page-title"
    >
      {sideVisual}
      <div className="destination-page__content">
        {!hideSectionIndex && <p className="destination-page__index">PORTFOLIO SECTION {id}</p>}
        <h1 className="destination-page__title" id="destination-page-title">{title}</h1>
        <p className="destination-page__description">{description}</p>
        {children || <p className="destination-page__placeholder">Page content will be added here.</p>}
        <button type="button" className="profile-hero__action destination-page__back" onClick={onBackToProfile}>
          {backLabel}
        </button>
      </div>
    </section>
  );
}

export default DestinationPage;
