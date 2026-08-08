import { useQuery } from "@tanstack/react-query";
import { getProductApi } from "../api/ProductsApi";

export const useProducApi = () => {
  let { data, isPending } = useQuery({
    queryKey: ["products"],
    queryFn: getProductApi,
    staleTime: 5000,
  });


  //Debugging req (Due to TanStack Query)
   let filterProducts = (searchParam)=>{
    let filterData = data.filter((val)=>{
      return val.title.toLowerCase().includes(searchParam.toLowerCase())
    })
   console.log(filterData)

   }


  return {
    data,
    isPending,
    filterProducts
  };
};
