import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage2 from "./Pages/HomePage2";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavScrollExample from "./Components/NavBar";
import ChampionsPage from "./Pages/ChampionsPage";
import RegionsPage from "./Pages/RegionsPage";
import QuizPage from "./Pages/QuizPage";
import ChampionPage from "./Pages/ChampionPage";
import RegionPage from "./Pages/RegionPage";


function App() {
    
return ( <>
<BrowserRouter>
<NavScrollExample/>
<Routes>
<Route path="/" element={<HomePage2/>}/>
<Route path="/champions" element={<ChampionsPage />}/>
<Route path="/regions" element={<RegionsPage />}/>
<Route path="/region/:index" element={<RegionPage />}/>
<Route path="/quiz" element={<QuizPage />}/>
<Route path="/champion/:name" element={<ChampionPage />}/>

</Routes>
</BrowserRouter>
</>
)
}
 
export default App