import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const createPortfolio = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/portfolio`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response?.data;
  } catch (error) {
    console.error("Error:", error);
  }
};

export const getPortfolioBySlug = async (slug) => {
  try {
    const response = await axios.get(`${API_URL}/portfolio/${slug}`);
    console.log("slug port", response?.data);
    return response?.data;
  } catch (error) {
    console.log(error.message);
  }
};
