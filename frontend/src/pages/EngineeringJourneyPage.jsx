import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "06",
  path: "/engineering-journey",
  title: "Engineering Journey",
  description: "Your complete technical timeline",
};

function EngineeringJourneyPage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default EngineeringJourneyPage;
