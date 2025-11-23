import { useEffect, useState } from "react";
import LolServices from "../Components/Services/LolServices";
import ChampionsCard from "../Components/ChampionsCard";
import { Container } from "react-bootstrap";


const ChampionsPage = () => {

        const [champions, setChampions] = useState([]);
    
        const fetchGetLolChampions = async () => {
           
           
            try {
                const response = await LolServices.getLol();
                setChampions(Object.values(response.data))
            } catch (error) {
                console.error(error)
            }
        }
    
        useEffect (() => {
            fetchGetLolChampions();
        },[])

    return   <>

            <Container fluid className="d-flex flex-column align-items-center pt-3 gap-3">
            <h1>Champions</h1>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
                {champions.map((champion) => {
                    return <ChampionsCard champions={champion} key={champion.id} />
                })}
            </div>
        </Container>
    </>;
}
export default ChampionsPage;