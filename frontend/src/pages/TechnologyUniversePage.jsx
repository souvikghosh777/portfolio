import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "08",
  path: "/technology-universe",
  title: "Technology Universe",
  description: "Java, Python, React, AI/ML, Linux",
};

function TechnologyUniversePage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default TechnologyUniversePage;
