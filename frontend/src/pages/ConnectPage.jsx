import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "10",
  path: "/connect",
  title: "Connect With Me",
  description: "Let's talk about ideas, projects, and opportunities.",
};

function ConnectPage(props) {
  return (
    <DestinationPage {...definition} {...props}>
      <a
        className="profile-hero__action profile-hero__action--primary"
        href="https://github.com/souvikghosh777"
        target="_blank"
        rel="noreferrer"
      >
        Connect on GitHub
      </a>
    </DestinationPage>
  );
}

export default ConnectPage;
