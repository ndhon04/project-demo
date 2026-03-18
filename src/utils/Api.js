import axios from "axios";

const params = {
  headers: {
    Authorization: "Bearer " + import.meta.env.VITE_KEY,
  },
};

export const fetchDataFromApi = async (url) => {
  try {
    const { data } = await axios.get(import.meta.env.VITE_URL + url, params);
    return data;
  } catch (err) {
    console.log(err);
    return err;
  }
};

export const insertDataToApi = async (url, input) => {
  try {
    const { data } = await axios.post(
      import.meta.env.VITE_URL + url,
      input,
      params
    );
    return data;
  } catch (err) {
    console.log(err);
    return err;
  }
};
