import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "09",
  path: "/github-activity",
  title: "GitHub Activity",
  description: "Repositories and contributions",
};

function GitHubActivityPage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default GitHubActivityPage;
