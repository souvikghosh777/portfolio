import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "07",
  path: "/achievements",
  title: "Achievements",
  description: "Infosys, Gemini, Hack4Delhi",
};

function AchievementsPage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default AchievementsPage;
