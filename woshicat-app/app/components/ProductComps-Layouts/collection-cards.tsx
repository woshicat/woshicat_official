'use client'
// CollectionCards.tsx
import React, { useEffect, useState } from 'react';
import { getCollectionProductsHelper } from '../../server_actions/action';
import Link from 'next/link';
import FadeInImage from '../transitions-navigation/FadeInImages';
import Image from 'next/image';
import CoverHeader from './heroImageInsert';

interface CollectionType {
    collectionHandle: string
}

const CollectionCards: React.FC<CollectionType> = ({ collectionHandle }) => {
  const [products, setProducts] = useState<any[]>([]);
  const [error, setError] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  
  useEffect(() => {

    const fetchData = async () => {
      setLoading(true);
      const products = await getCollectionProductsHelper(collectionHandle);
      try {
        setProducts(products);
      } catch (error) {
        console.error('Error fetching server component props:', products);
        setError(products);
      } 
      setLoading(false);
      
    };
    fetchData();
    console.log('Products Gallery loaded.');
  }, [collectionHandle]);

  if (loading) {
    return (
      <div className={`flex justify-center w-full md:w-4/5 mx-1 mx-auto gap-2`}>
        <Image
          src="/loading_assets/Yoyo_Walk_Cycle_Forward.gif"
          alt="Yoyo walk cycle"
          width={400}
          height={1}
          unoptimized={true}
        />
      </div>
    );
  }

  if (error != null) {
    return <div className='flex justify-center w-[100vw] h-[50vh] mt-64'>Something happened on our end!</div>;
  }


  return (
    <>
    <div className="relative h-64 mb-8 overflow-hidden">
      <CoverHeader
        src={products[0].collectionImg} 
        alt={products[0].collectionAlt}
        header={products[0].collectionTitle}
        additional="object-[25%_58%] object-cover object inset-0 h-full w-full"
      />
    </div>
    <div className={`grid grid-cols-2 w-full md:w-4/5 mx-1 mx-auto lg:grid-cols-4 gap-2 fade-in ${!loading ? 'show' : ''} `}>
      {/* Render your products here using the 'products' state */}
      {products.map((product) => (
        // Render each product item
        <FadeInImage key={product.handle}>
        <div className={`relative text-center h-full`} 
          key={product.handle}
        >
          <div className={`absolute top-0 right-0 p-2 m-1 text-white bg-red-800 pointer-events-none ${!product.available ? '' : 'hidden'}`}>Sold Out!</div>
          
          <div className={`bg-white flex justify-center overflow-hidden`}>
            <Link className='w-full flex justify-center bg-white' href={`/collections/${product.collection}/${product.handle}`} passHref>
            {/* Render product details */}
            <div className='relative aspect-square flex justify-center items-center'>
              {/* Default product image */}
              <img 
                src={product.images[0].url} 
                alt={product.images[0].altText} 
                className={`${product.handle.includes('shirt', 'hoodie') ? 'object-contain' : 'object-cover'} h-full w-full transition-opacity duration-500 ease-in-out sm:hover:opacity-0`}
              />
              {/* Hover image */}
              <img 
                src={product.images[product.images.length - 2].url} 
                alt={product.images[product.images.length - 2].altText} 
                className={`object-cover max-sm:hidden absolute top-0 left-0 w-full h-full opacity-0 transition-opacity duration-125 ease-in-out bg-white sm:hover:opacity-100`}
              />
            </div>
            </Link>
          </div>
          <div className='flex w-full p-2 text-xs'>
            <div className="text-stone-700 me-auto lg:text-sm">{product.title}</div>
            <div className="text-stone-700 ms-auto lg:text-sm">${product.price}</div>
          </div>
        </div>
      </FadeInImage>
      ))}
    </div>
    </>
  );
}

export default CollectionCards;