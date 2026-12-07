import DestinationPage from "./DestinationPage.jsx";
import AstronautCompanion from "./AstronautCompanion.jsx";
import EngineeringStatisticsWidget from "./EngineeringStatisticsWidget.jsx";

export const definition = {
  id: "02",
  path: "/engineering-statistics",
  title: "Engineering Statistics",
  description: "Projects, achievements, research",
};

function EngineeringStatisticsPage(props) {
  return (
    <DestinationPage
      {...definition}
      {...props}
      className="destination-page--statistics"
      hideSectionIndex
      sideVisual={<AstronautCompanion />}
    >
      <EngineeringStatisticsWidget onNavigateToOption={props.onNavigateToOption} />
    </DestinationPage>
  );
}

export default EngineeringStatisticsPage;
