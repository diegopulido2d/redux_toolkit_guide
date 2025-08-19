import AllProducts from './components/all-products';
import SearchProduct from './components/search-product';
import Counter from './components/counter';
import AddNewProduct from './components/add-new-product';

const App = () => {
  return (
    <>
      <Counter />
      <AllProducts />
      <SearchProduct />
      <AddNewProduct />
    </>
  )
}

export default App