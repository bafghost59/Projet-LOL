import { Container } from "react-bootstrap";
import ChampionsCarousel from "../Components/ChampionsCarousel";
import { useEffect, useState } from "react";
import LolServices from "../Components/Services/LolServices";

const HomePage2 = () => {
  const [champions, setChampions] = useState([]);

  const fetchGetLol = async () => {
    try {
      const response = await LolServices.getLol();
      setChampions(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchGetLol();
  }, []);

  return (
    <>
      <Container fluid className="p-0 m-0 vh-100">

        <ChampionsCarousel />
      </Container>
    </>
  );
};

export default HomePage2;
