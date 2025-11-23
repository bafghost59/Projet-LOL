import { Carousel } from "react-bootstrap";

const ChampionsCarousel = () => {
  return (
    <Carousel fade className="w-100 vh-100">
      <Carousel.Item className="h-100">
        <img
          className="d-block w-100 h-100"
          style={{ objectFit: "cover" }}
          src="https://d18qa1zi1lagoc.cloudfront.net/articles/MyU74sV0fSWAw7rRhzwtzgQjgR50tKjQf9Q8x4xa.jpg"
          alt="Champion 1"
        />
      </Carousel.Item>
      <Carousel.Item className="h-100">
        <img
          className="d-block w-100 h-100"
          style={{ objectFit: "cover" }}
          src="https://cdn1.epicgames.com/offer/24b9b5e323bc40eea252a10cdd3b2f10/EGS_LeagueofLegends_RiotGames_S1_2560x1440-47eb328eac5ddd63ebd096ded7d0d5ab"
          alt="Champion 2"
        />
      </Carousel.Item>
      <Carousel.Item className="h-100">
        <img
          className="d-block w-100 h-100"
          style={{ objectFit: "cover" }}
          src="https://displays.riotgames.com/static/content-original-championillustrations-group-slashes-9828cf13cecf88fb9f21ee17afa6874e.jpg"
          alt="Champion 3"
        />
      </Carousel.Item>
    </Carousel>
  );
};

export default ChampionsCarousel;
