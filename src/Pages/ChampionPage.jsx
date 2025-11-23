import { useEffect, useState } from "react";
import LolServices from "../Components/Services/LolServices";
import { useParams } from "react-router-dom";
import { Container } from "react-bootstrap";
import "../Styles/ChampionDetail.css";

const ChampionPage = () => {
  const { name } = useParams();
  const [champion, setChampion] = useState({});
  const [championStats, setChampionStats] = useState([]);
  const [championSkins, setChampionSkins] = useState([]);

  const fetchGetLolChampionsById = async () => {
    try {
      const response = await LolServices.getLolByName(name);
      setChampion(response.data.data[name]);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchGetStats = async () => {
    try {
      const Element = await LolServices.getLolByName(name);
      setChampionStats(Object.entries(Element.data.data[name].info));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchGetSkins = async () => {
    try {
      const Element = await LolServices.getLolByName(name);
      setChampionSkins(Element.data.data[name].skins);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchGetLolChampionsById();
    fetchGetStats();
    fetchGetSkins();
  }, [name]);

  const splashUrl =
    "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/" +
    champion.id +
    "_0.jpg";

  return (
    <>
      <div className="bg">
        <img className="bg" src={splashUrl} alt={`${champion.name} splash`} />
      </div>

      <Container className="pt-4">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12 mb-3">
            <img
              src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.name}_0.jpg`}
              alt={champion.name}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-lg-6 col-md-12 text-center">
            <h1 className="title">{champion.name}</h1>
            <p className="lead">{champion.lore}</p>

            <h2 className="title mt-4">Catégorie</h2>
            <p>{champion.title}</p>

            <h2 className="title mt-4">Statistiques</h2>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              {championStats.map(([key, value]) => (
                <span
                  key={key}
                  className="btn btn-info p-2"
                  title={key}
                  style={{ minWidth: "80px" }}
                >
                  {key}: {value}
                </span>
              ))}
            </div>
          </div>
        </div>

        <h2 className="title mt-5 text-center">Skins</h2>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {championSkins.map((skin) => (
            <span key={skin.id} className="btn btn-info p-3">
              {skin.name}
            </span>
          ))}
        </div>
      </Container>
    </>
  );
};

export default ChampionPage;

