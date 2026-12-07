import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "03",
  path: "/currently-building",
  title: "Currently Building",
  description: "ClusterX and ongoing work",
};

function CurrentlyBuildingPage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default CurrentlyBuildingPage;
