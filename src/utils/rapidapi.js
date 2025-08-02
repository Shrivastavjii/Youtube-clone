import axios from "axios";

const API_KEY=import.meta.env.VITE_YOUTUBE_API_KEY;
console.log('API Key:', API_KEY);
const BASE_URL="https://youtube138.p.rapidapi.com"

const options = {
	headers: {
		'x-rapidapi-key': API_KEY,
		'x-rapidapi-host': 'youtube138.p.rapidapi.com'
	}
};

export const fetchData=async(url)=>{
    try{
        const {data} = await axios.get(`${BASE_URL}/${url}`,options);
        console.log(data)
        return data;
    }catch(error){
        console.error("error fetching api data: ",error);
        throw error;
    }
}