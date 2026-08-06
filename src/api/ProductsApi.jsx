import { axiosInstance } from "../config/axiosInstance";

export let getProductApi = async () => {
  try {
    let res = await axiosInstance.get("/products");
    return res.data.products;
  } catch (error) {
    console.log("Erros in Api", error);
  }
  return;
};
