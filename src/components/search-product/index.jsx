import React, {useState} from 'react';
import { useGetAllProductsByIdQuery } from "../../app/service/dummyData"

const SearchProduct = () => {

    const [productId, setProductId] = useState("");

    const handleSearch = () => {
        
        if (productId) {
            console.log("Searching for product with ID:", productId);
            /*
            useGetAllProductsByIdQuery(productId).then(response => {
                if (response.data) {
                    console.log("Product found:", response.data);
                } else {
                    console.error("Product not found");
                }
            }).catch(error => {
                console.error("Error fetching product:", error);
            });
            */
        }
    }

  return (
    <>
        <h1>Search for a product:</h1>
        <div style={{ display: "flex"}}>
            <input onChange={(e)=>{setProductId(e.target.value)}} type="text" />
            <button onClick={handleSearch}>Search</button>
        </div>
        <div>
        </div>
    </>
  )
}

export default SearchProduct