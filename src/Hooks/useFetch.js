import { useEffect, useState } from "react";
import { fetchDataFromApi } from "../utils/Api";

export default function useFetch(endpoint) {
  const [data, setData] = useState();

  const makeCallApi = () => {
    fetchDataFromApi(endpoint).then((res) => {
      setData(res.data);
    });
  };

  useEffect(() => {
    makeCallApi();
  }, [endpoint]);
  return data;
}
