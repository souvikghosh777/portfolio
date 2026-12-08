import DestinationPage from "./DestinationPage.jsx";
import CurrentlyBuildingCard from "../components/CurrentlyBuildingCard.jsx";

export const definition = {
  id: "03",
  path: "/currently-building",
  title: "Currently Building",
  description: "A trusted-LAN console for distributed computing.",
};

function CurrentlyBuildingPage(props) {
  return (
    <DestinationPage
      {...definition}
      {...props}
      className="destination-page--currently-building"
      hideSectionIndex
    >
      <CurrentlyBuildingCard />
    </DestinationPage>
  );
}

export default CurrentlyBuildingPage;
