import DestinationPage from "./DestinationPage.jsx";

export const definition = {
  id: "05",
  path: "/ai-research-lab",
  title: "AI Research Lab",
  description: "LLM, ARC-AGI, neural networks",
};

function AIResearchLabPage(props) {
  return <DestinationPage {...definition} {...props} />;
}

export default AIResearchLabPage;
