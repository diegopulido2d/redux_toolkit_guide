import { useAddNewProductMutation } from "../../app/service/dummyData"

const AddNewProduct = () => {

  const [addNewProduct, {data, error, isLoading}] = useAddNewProductMutation(); 

  if(error) {
    return <p>Error adding product: {error.message}</p>
  }

  if(isLoading) {
    return <p>Adding product...</p>
  }

  const handleAddProduct = async () => {
    try{
        const newProduct = {
            title: "New Product",
            price: 99.99,
            description: "This is a new product", 
        }
        await addNewProduct(newProduct)
    }catch(err) {
        console.error("Failed to add product:", err);
  }}

  return (
    <>
    <h3>{data?.title}</h3>
    <p>{data?.price}</p>
    <p>{data?.description}</p>
    <button onClick={handleAddProduct} disabled={isLoading}>AddNewProduct</button>
    </>
  )
}

export default AddNewProduct