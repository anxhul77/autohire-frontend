import axios from "axios";

export const Api=axios.create({
    baseURL:`${import.meta.env.VITE_BACK_END_URL}/api`,
     withCredentials: true,
}

)
