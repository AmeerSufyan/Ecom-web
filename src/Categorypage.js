import React, {useState, useEffect} from 'react';
import { useParams } from 'react-router-dom';

const CategoryPage = ({searchTerm, addToCart, categoryData}) => {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);
    useEffect(() => {
      if(categoryData[categoryName]){
        setProducts(categoryData[categoryName]);
      }
    }, [categoryName, categoryData]);
 
   // Filter products by search term
   const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  if (!filteredProducts.length) {
    return <h2 className="text-center mt-64 mb-10 md:mt-40 text-xl">No matching products found.</h2>;
  }
    if (!products.length) {
      return <h2>No products found for this category.</h2>;
    }
  
    return (
      <div>
        <h2 className="text-3xl text-center mt-64 md:mt-40 ">
          {categoryName.replace(/_/g, ' ')} Products
        </h2>
        <div className="flex flex-wrap justify-center gap-7 mt-10">
          {filteredProducts.map((product, index) => (
            <div key={index} className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10 w-full md:w-1/6 h-104">
              <div className="w-1/2 md:w-full h-3/4 overflow-hidden">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <p className="mt-4">{product.name}</p>
              <p className="mt-4">RS: {product.price}</p>
              <button onClick={() => addToCart(product)}  className='bg-black mt-5 text-white p-3 rounded-3xl text-lg'>Add To Cart</button>
            </div>
          ))} 
        </div>  
      </div>
    );
  };

  export default CategoryPage;