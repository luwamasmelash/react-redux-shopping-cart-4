import React, { useEffect, useState } from 'react'
import { Circles } from 'react-loader-spinner';
import { ProductTile } from '../Components/ProductTile';

export const Home = () => {

    const [ products, setProducts ] = useState([]);
    const [ loading, setLoading ] = useState(false);


    async function fetchListProducts() {
        setLoading(true);
        try{
            const res = await fetch("https://fakestoreapi.com/products");
            const data = await res.json();

            if(data) {
                setLoading(false)
                setProducts(data);
            }

        }catch(error) {
            console.log(error);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchListProducts()
    }, [])


  return (
    <div>
        {loading ? 
          <div className='min-h-screen w-full flex justify-center items-center'>
            <Circles 
              height={'120'}
              width={'120'}
              color='rgb(127,29,29)'
              visible={true}
            />
          </div> :
          <div className='min-h-[80vh] grid sm:grid-cols-2 md:grid-cols-4 space-x-5 space-y-10 lg-grid-cols-4 max-w-6xl mx-auto p-3'>
            {products && products.length ?
              products.map((product) =>(
                <ProductTile product={product} />
              ))
              : null
            }
          </div>
        }
    </div>
  )
}
