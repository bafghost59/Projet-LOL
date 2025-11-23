// import axios from "axios";
import axios from "axios";
import { TOKEN } from "./config";
import Champions from "./Données/Champions.json"
import Regions from "./Données/Regions.json"
import QuestionAnswer from "./Données/QuestionsAnswer.json"

function getLol() {
    return Champions
}
function getRegions() {
    return Regions
}
function getRegionsByName(index) {
    return Regions[index]
}

function getLolByName(name) {
    return axios.get("https://ddragon.leagueoflegends.com/cdn/15.21.1/data/fr_FR/champion/" +name+ ".json")
}

function getQuiz(id) {

return QuestionAnswer

}

export default {
    getLol, getLolByName, getRegions, getRegionsByName, getQuiz
}

