import axios from "axios";

const apiClient = axios.create({
    baseURL:'http://localhost:5000/',
    timeout:3000,
    headers:{
        "Content-Type":'application/json'
    }

}) 
export default apiClient;