import { useGetAllProductsQuery } from "../../app/service/dummyData"

const AllProducts = () => {
 
  const { data, isError, isLoading } = useGetAllProductsQuery();
  const products = data?.products || [];

  if (isError) {
    return <p>Error loading products</p>;
  }

  return (
    <>
        <div>All products:</div>
        {isLoading ? <p>Loading...</p> : (
            <ul>
            {products.length ? products.map(product => (
                <li key={product.id}>
                    {product.title} - ID #{product.id} - ${product.price}
                </li>
            )) : <p>No products found</p>}
        </ul>
        )}
    </>
    
  )
}

export default AllProducts