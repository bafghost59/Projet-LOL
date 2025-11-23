import { useEffect, useState } from "react";
import LolServices from "../Components/Services/LolServices";
import { useNavigate, useParams } from "react-router-dom";
import { Container } from "react-bootstrap";
import RegionDescription from "../Components/RegionDescription";

const RegionPage = () => {
    const { index } = useParams();
    const [region, setRegion] = useState ([]) 
    const [nomIndex, setNomIndex] = useState ([])
    const [champions, setChampions] = useState([]);
    const [championIds, setChampionIds] = useState ([]) 
    const navigate = useNavigate()
    const fetchGetRegionByName= async () => {
        try {
            
            const Element = await LolServices.getRegionsByName(index);
            setNomIndex(index) 
            setRegion(Element)
    } catch (error) {
      console.error(error);
    }
  };

    const fetchGetChampionsIds = async () => {
      try {
          const Element = await LolServices.getRegionsByName(index)
          setChampionIds(Element.championIds)

      } catch (error) {
          console.error(error)
      }
    }

            const fetchGetLolChampions = async () => {
               
               
                try {
                    const response = await LolServices.getLol();
                   
                    setChampions(Object.values(response.data))
                } catch (error) {
                    console.error(error)
                }
            }
        

  useEffect(() => {
    fetchGetRegionByName(index);
    fetchGetChampionsIds(index);
    fetchGetLolChampions();
  }, [index]);

  return (
    <>
      <Container>
        <div className="d-flex flex-row flex-wrap justify-content-center align-items-center gap-3">
     
            <h1 className="title pt-5">{nomIndex}</h1>

           <RegionDescription region={region} key={region.index} />
            
        </div>

        <h1 className="title d-flex justify-content-center"> Champions associés </h1>

          <div className="d-flex flex-row flex-wrap justify-content-center align-items-center gap-3 pt-5">
            {championIds.map((toto) => {

                return ( <span  className="btn btn-info d-flex flex-row  p-3" toto={toto} key={toto.id}>
                    {toto}
                </span>
                );


               
        })}
        
          </div>


      </Container>
    </>
  );
};

export default RegionPage;
