import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "10",
  path: "/latest-experiments",
  title: "Latest Experiments",
  description: "New models, code and technical tests",
};

function LatestExperimentsPage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default LatestExperimentsPage;
