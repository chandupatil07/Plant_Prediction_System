import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api",
});

export const getDailyDecision = async () => {
  const res = await API.get("/decision/daily");
  return res.data;
};
