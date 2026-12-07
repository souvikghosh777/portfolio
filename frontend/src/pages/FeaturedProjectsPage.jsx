import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "04",
  path: "/featured-projects",
  title: "Featured Projects",
  description: "AgriGuru.ai, ClusterX, Nursing",
};

function FeaturedProjectsPage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default FeaturedProjectsPage;
