import { Container } from "react-bootstrap";

import LolServices from "../Components/Services/LolServices";
import { useEffect, useState } from "react";
import RegionCard from "../Components/RegionCard";
import { useParams } from "react-router-dom";

const RegionsPage = () => {
const { name } = useParams();
const [region, setRegion] = useState([]);

  const fetchGetRegions = async () => {
    try {
      const response = await LolServices.getRegions(name);
      setRegion(Object.entries(response));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchGetRegions();
  }, []);

  return (
    <>
    <h1 className="title d-flex justify-content-center pt-4 p-3">Régions</h1>
      <Container className="d-flex flex-row pt-5 p-5">

        <div className="d-flex flex-row flex-wrap gap-5 justify-content-center">
          {region.map((entries) => {
            console.log(entries.name)
            return <RegionCard entries={entries} key={entries[0]} />
          })}
        </div>
      </Container>
    </>
  );
};

export default RegionsPage;
