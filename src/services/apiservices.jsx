import axios from "axios";

const api = axios.create({
    baseURL:"https://outpass-backend-njah.onrender.com"
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export const verifyLogin = (data)=>{
    return api.post('/postlogin',data);
}

export const addStudentData = (data) => {
    return api.post('/postdata',data);
}

export const getStudentsData = (id) => {
    return api.get(`/getdata/${id}`);
}

export const modifyAllowed = (data) => {
    return api.put('/modifyallow',data);
}

export const modifyDeny = (data) => {
    return api.put('/modifydeny',data);
}

export const postOfficerData = (data) => {
    return api.post("/postsec",data)
}

export const getOfficerData = (id) => {
    return api.get(`/getOffData/${id}`);
}