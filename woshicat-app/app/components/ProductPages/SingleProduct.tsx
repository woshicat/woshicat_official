'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { getProductByHandleHelper,  addToCart } from '@/app/server_actions/action';
import { Carousel } from "@material-tailwind/react";
import ProductDescription from '../product-description';
import Image from 'next/image';
import { useCart } from '../cart/cartContext';
import LoadingIcon from '../loading';
import Loader from '../LoadingScreen';
import NotFound from '@/app/not-found';

interface Handle {
    handle: string
}

const SingleProductCard: React.FC<Handle> = ({ handle }) => {
    const { setCartOpen, setCartUpdated, setCartItemsLoading, colorList } = useCart();
    const [item, setItem] = useState<any>(null);
    const [error, setError] = useState<any>(null);
    const [pageLoad, setPageLoading] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    
    const colors: Set<string> = new Set();
    const sizes: Set<string> = new Set();
    const variantAvailable: Map<string, number> = new Map();

    const currFormat = new Intl.NumberFormat('default', {
        style: 'currency',
        currency: 'USD',
    });

    // Product fetching
    useEffect(() => {
        setPageLoading(true);
        const fetchData = async (): Promise<void> => {
            try { 
                const productListing = await getProductByHandleHelper(handle);
                setItem(productListing);
                productListing.variants.map((variant: any) => {
                    variantAvailable.set(variant.title, variant.quantity)
                });
                // console.log(variantAvailable.get('XL / Off-white'))
                
            } catch (error) {
                console.error('Something went wrong!');
                setError(error);
            } finally {
                setPageLoading(false);
            }
        };

        fetchData();
    }, []);
    
// --------------------------------------------------------------------------------------------------------------------------

    const checkColor = (color: string) => {
        return colors.has(color)
    }
    const checkSize = (size: string) => {
        return sizes.has(size);
    }
    // Handle quantity selection
    const handleQuantitySelection = (e: { target: { value: string; }; }) => {
        setQuantity(parseInt(e.target.value) || 1);
    }

    // Size and color selection and add to cart by variant:
    const handleColorSelection = (color: string) => {
        setSelectedColor(color);
    }

    const handleSizeSelection = (size: string) => {
        setSelectedSize(size)
    }
    
    // Return selected variant to add to cart
    const selectVariantByID = useMemo(() => {
        
        if (!selectedColor && !selectedSize) return null;

        const selectedVariant = item.variants.find(
            (variant: { title: string; }) => variant.title === `${selectedSize} / ${selectedColor}`
        );

        return selectedVariant ? selectedVariant.id : null;

    },[selectedSize, selectedColor]);

// --------------------------------------------------------------------------------------------------------------------------

    const addItemToCart = async () => {
        setIsLoading(true);
        setCartItemsLoading(true);
        const selectedVariant = selectVariantByID;
        //await addToCart(selectedVariant, quantity);
        setCartUpdated(true);
        setCartOpen(true);
        setIsLoading(false);
        setCartItemsLoading(false);
    }
// --------------------------------------------------------------------------------------------------------------------------
    if (pageLoad) {
        return (
        <>
        <Loader />
        </>
        );
    }

    // Error handling
    if (error) {
        return <NotFound />;
    }

    if (!item || !item.images) {
        return <div className='flex justify-center items-center h-[100vh]'></div>;
    }

// --------------------------------------------------------------------------------------------------------------------------

// --------------------------------------------------------------------------------------------------------------------------
    return (
        <>
        <div className={`relative flex justify-center items-center h-[50vh] w-full bg-stone-200 mb-8 fade-in ${!pageLoad ? 'show' : ''}`}>
            {/* Insert hero image for each product. Upload directly as part of code base in Vercel i.e., /[handle] */}
            <div className='absolute object-cover w-screen h-full bg-black/25 z-[100] flex items-center justify-center'>
                <h1 className='text-[#FAF9F6] text-7xl'>{item.title}</h1>
            </div>
            <Image 
                src={item.images[2] ? item.images[2].url : item.images[0].url}
                alt={`Image of the ${handle}`}
                fill={true}
                priority
                className='object-cover'
            />
        </div>
        <div className='h-full w-full text-lg p-5 lg:w-4/5 mx-auto flex items-start' key={item.id}>
            <div className='flex justify-center items-start grid md:grid-cols-2 gap-8'>
                {/* Apparel Images */}
                {item.images.length > 0 && (
                    <div className='relative md:col-span-1 bg-white rounded-md'>
                        {/* Render product details */}
                        {/* Add a carousel for images inside current div */}
                        <Carousel
                            prevArrow={({ handlePrev }) => (
                                <button
                                    color="black"
                                    onClick={handlePrev}
                                    className="absolute top-2/4 left-3 -translate-y-2/4 rounded-md p-3 hover:bg-black/20 transition duration-200"
                                >
                                  <Image src={'/icons/caret-left-solid.svg'} alt={'left arrow'} width={8} height={1}/>
                                </button>
                              )}
                              nextArrow={({ handleNext }) => (
                                <button
                                    color="black"
                                    onClick={handleNext}
                                    className="absolute top-2/4 right-3 -translate-y-2/4 rounded-md p-3 hover:bg-black/20 transition duration-200"
                                >
                                  <Image src={'/icons/caret-right-solid.svg'} alt={'right arrow'} width={8} height={1}/>
                                </button>
                            )}
                            className="flex items-center overflow-hidden max-md:aspect-square"
                            placeholder={undefined}
                            navigation={({ setActiveIndex, activeIndex, length }) => (
                                <div className="absolute bottom-4 left-2/4 z-50 flex -translate-x-2/4 gap-2 max-sm:hidden">
                                    {new Array(length).fill("").map((_, i) => (
                                        <span
                                            key={i}
                                            className={`block flex justify-center items-center h-1 cursor-pointer transition-all content-[''] ${activeIndex === i ? "w-12 mb-4" : "w-12 mb-4 opacity-25"}`}
                                            onClick={() => setActiveIndex(i)}
                                        >
                                            <Image
                                                    key={i}
                                                    src={item.images[i].url}
                                                    alt={item.images[i].altText || ''}
                                                    className={`aspect-square object-cover`}
                                                    width={100} height={1}
                                                />
                                        </span>
                                    ))}
                                </div>
                            )} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} >
                            {item.images.map((image: {url: string, altText: string}, index: number) => (
                                <img
                                    key={index}
                                    src={image.url}
                                    alt={image.altText}
                                    className='mx-auto snap-center pointer-events-none object-cover h-full'
                                />
                            ))}
                        </Carousel>
                        
                    </div>
                    
                )}
                    
                <div className='lg:col-span-1 h-full w-full flex flex-col justify-center'>
                    <div className='w-full'>
                        <h3 className="text-4xl font-bold text-black">{item.title}</h3>
                        <p className="my-8 text-lg font-medium text-stone-900">{currFormat.format(Number(item.price))}</p>
                    </div>
                
                    {/* Apparel Colors */}
                    {item.variants?.length > 0 && (
                        <>
                            <div className='my-2 flex items-center text-xl'>Color</div>
                            <div className='flex items-center'>
                            {item.variants.map((variant: any, index: number) => {
                                if (!checkColor(variant.color)) {
                                    colors.add(variant.color);
                                    const color: any = colorList.get(variant.color);
                                    return (
                                        <button
                                            key={index}
                                            style={{ backgroundColor: color }}
                                            className={`bg-[${color}] rounded-full border-2 me-2 p-2 w-10 h-10 text-sm font-semibold text-black shadow-sm hover:bg-stone-300 transition duration-300 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-stone-600 ${
                                                selectedColor === variant?.color ? 'border-stone-700' : 'border-stone-300'
                                            }`}
                                            onClick={
                                                () => {
                                                    handleColorSelection(variant.color)
                                                    }
                                            }
                                        >  
                                        </button>
                                    );
                                }
                                })}
                            </div>
                        </>
                    )}
                
                    {item.variants?.length > 0 && (
                        <>
                            <div className='mt-4 my-2 flex items-center text-xl'>Size</div>
                            <div className='my-4 flex items-center'>
                                {item.variants.map((variant: any, i: number) => {
                                    const sizing: string = variant.size;
                                    if (!checkSize(sizing)) {
                                        sizes.add(sizing)
                                        return (
                                            <button
                                                key={i}
                                                className={`rounded-full border-2 border-stone-300 me-1 p-2 w-10 h-10 text-sm font-semibold shadow-sm 
                                                ${
                                                    variant.quantity === 0 ? 'bg-gray-400 text-gray-600 cursor-not-allowed' : 'bg-stone-200 hover:bg-stone-500 transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600'
                                                } ${
                                                    selectedSize === sizing ? 'bg-stone-500 text-white' : ''
                                                }`
                                                }
                                                disabled={!(variant.quantity > 0)}
                                                onClick={() => handleSizeSelection(sizing)}
                                            >
                                                {sizing}
                                            </button>
                                        )
                                    }
                                    }
                                )
                                }
                            </div>
                        </>
                    )}
                    <div className='flex gap-2'>
                        <div className="mt-4 flex items-center">
                            <select
                            id="quantity"
                            name="quantity"
                            value={quantity}
                            onChange={handleQuantitySelection}
                            className="w-16 h-full border border-gray-300 rounded-sm p-1 text-center"
                            >
                            {[...Array(5)].map((_, i) => (
                                <option key={i + 1} value={i + 1}>
                                {i + 1}
                                </option>
                            ))}
                            </select>
                        </div>
                        <button
                            className="rounded-sm flex items-center justify-center grid grid-cols-6 bg-stone-400 w-3/5 mt-4 p-2 text-md font-semibold text-white shadow-sm hover:bg-stone-500 transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600"
                            disabled={
                                item.variants && item.variants.length === 0 
                                ? (!selectedSize || !selectedColor) 
                                : !selectedSize || !selectedColor
                            }
                            onClick={(e) => {
                                e.preventDefault();
                                addItemToCart();
                            }}
                            >
                            <div className='col-span-6 flex justify-center items-center min-h-full'>
                                {isLoading ? <LoadingIcon/> : 'Add to Cart'}
                            </div>
                        </button>
                    </div>
                    {/* Product Description: Need to make components for product description and add to cart button */}
                    <div className='my-8 flex flex-col items-start text-lg gap-4'>
                        <ProductDescription description={item.description}/>
                    </div>
                    
                </div>
            </div>
        </div>
        </>
    );
}

export default SingleProductCard;