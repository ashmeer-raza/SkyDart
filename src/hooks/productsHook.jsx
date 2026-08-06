import { useQuery } from "@tanstack/react-query";
import { getProductApi } from "../api/ProductsApi";

export const useProducApi = () => {
  let { data, isPending } = useQuery({
    queryKey: ["products"],
    queryFn: getProductApi,
    staleTime: 5000,
  });
  return {
    data,
    isPending,
  };
};
