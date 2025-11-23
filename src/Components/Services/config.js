import axios from "axios";
export const TOKEN = "RGAPI-aa572afc-0e9f-41d8-bb15-38378697f3e0"

function getLol () {
    return axios.get ("https://br1.api.riotgames.com/lol/platform/v3/champion-rotations")



}

export default { 
    getLol
}