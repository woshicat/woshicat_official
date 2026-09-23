'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { getProductByHandleHelper, addToCart } from '@/app/server_actions/action';
import ProductCarousel from '../../carousels/productCarousel';
import ScrollingCarousel from '../../carousels/Carousel';
import { getProductRecommendationsHelper } from '@/app/server_actions/action';
import Image from 'next/image';
import { Suspense } from 'react';
import { useCart } from '../../cart/cartContext';
import LoadingIcon from '../../transitions-navigation/loading';
import Loader from '../../transitions-navigation/LoadingScreen';
import { notFound } from 'next/navigation';
import FadeInImage from '../../transitions-navigation/FadeInImages';
import Link from 'next/link';
import MainProductDescription from '../components/main-product-description';
import VideoComponent from '../components/VideoComponent';
import { DarkMode } from '../../toggles/Dark_Mode/darkModeContext';
import { useProductPages } from './ProductPagesContext';
import BottomPagePopUp from './BottomPagePopUp';

interface Handle {
    handle: string
}

const SingleProductCard: React.FC<Handle> = ({ handle }) => {
    const { setCartUpdated, setCartItemsLoading, colorList, setItemAdded, setCartOpen, setCurrentItem } = useCart();
    const [item, setItem] = useState<any>(null);
    const [error, setError] = useState<any>(null);
    const [pageLoad, setPageLoading] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const { darkMode } = DarkMode();
    const { setImages, setIndex, setShowImages } = useProductPages();
    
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
                if (!productListing.tags.includes('no-variants')) {
                    productListing.variants.map((variant: any) => {
                        variantAvailable.set(variant.title, variant.quantity)
                    });
                }
               
            } catch (error) {
                console.error('Something went wrong!', error);
                setError(error);
            } finally {
                setPageLoading(false);
            }
        };

        fetchData();

        return () => { console.log("unmount / cleanup") };
    }, []);

    // Product recommendations fetching
    useEffect(() => {
        setPageLoading(true);
        const fetchRecommendationData = async (): Promise<void> => {
            try { 
                const productRecommendations = await getProductRecommendationsHelper(handle);
                setRecommendations(productRecommendations);
                
            } catch (error) {
                console.error('Something went wrong!', error);
                setError(error);
            } finally {
                setPageLoading(false);
            }
        };

        fetchRecommendationData();

        return () => { console.log("unmount / cleanup") };
    }, []);

    // handle single color case
    useEffect(() => {
        if (colors.size === 1) {
            let [head] = colors;
            setSelectedColor(head);
        }

        return () => { console.log("unmount / cleanup") };
    }, [colors]);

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

        if (selectedVariant) {
            return selectedVariant.id;
        };
        
        return null;

    },[selectedSize, selectedColor]);

    // Return selected variant to add to cart
    const selectVariantByColorID = useMemo(() => {
        
        if (!selectedColor) return null;

        console.log(selectedColor)
        const itemColorOnly = item.variants.find(
            (variant: any) => variant.title === `${selectedColor}`
        )
        //console.log(itemColorOnly)

        return itemColorOnly ? itemColorOnly.id : null;

    },[selectedColor]);

    function selectAccessoryID(): string {
        // console.log(item.variants.id);
        return item.variants.id;
    }
// --------------------------------------------------------------------------------------------------------------------------

    const hasNoVariants = () => {
        const noVariants: boolean = item.tags.includes('no-variants');
        return noVariants;
    }

    const scrollToCart = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    const addItemToCart = async () => {
        setIsLoading(true);
        setCartItemsLoading(true);
        setCurrentItem({'name': handle, 'quantity': quantity});

        if (hasNoVariants()) {
            const selectedItem = selectAccessoryID();
            await addToCart(selectedItem, quantity);
            console.log(selectedItem)
        } else {
            if (selectVariantByID) {
                const selectedItem = await selectVariantByID;
                console.log(selectedItem);
                await addToCart(selectedItem, quantity);
                console.log(selectedItem)
            }

            if (selectVariantByColorID !== null) {
                const selectedItem = await selectVariantByColorID;
                console.log(selectedItem);
                await addToCart(selectedItem, quantity);
                console.log(selectedItem)
            }
            
            
        };
        
        setCartUpdated(true);
        setIsLoading(false);
        setCartItemsLoading(false);
        setItemAdded(true);
        setCartOpen(true);
        scrollToCart();


        const itemAddTimeout = setTimeout(() => {
            setItemAdded(false);
        }, 3000);

        return () => { clearTimeout(itemAddTimeout) };
    }


// --------------------------------------------------------------------------------------------------------------------------
    if (pageLoad || !item) {
        return (
        <>
        <div className="relative w-screen h-screen overflow-hidden flex justify-center items-center">
            <Loader />
        </div>
        </>
        );
    }

    // Error handling
    if (error) {
        notFound();
    }
// --------------------------------------------------------------------------------------------------------------------------

// --------------------------------------------------------------------------------------------------------------------------
    return (
        <>
        <div className={`relative sticky top-0 flex justify-center items-center h-[57vh] w-screen fade-in rounded-b-[8px] overflow-hidden ${!pageLoad ? 'show' : ''}`}>
            {/* Insert hero image for each product.*/}
            <div className='absolute w-full h-full bg-black/65 z-100 flex items-center justify-center'>
                <h1 className='text-[#FAF9F6] text-4xl lg:text-7xl mt-[70px]'>{item.title}</h1>
            </div>
            <Image 
                src={item.images[2] ? item.images[2].url : item.images[0].url}
                alt={item.images[2] ? item.images[2].altText : item.images[0].altText}
                fill={true}
                priority
                className='object-cover object_[50%_35%] w-full opacity-70'
            />
        </div>
        
        <div className={`relative flex flex-col w-full mx-auto ${darkMode ? 'bg-stone-900/95 dark-text' : 'light-text bg-white/95'} rounded-t-[8px] pb-20`}>
            <div className='relative h-fit w-full text-lg lg:w-[90vw] mx-auto flex flex-col justify-start items-center' key={item.id}>
                <div className='mt-5 relative flex justify-center items-start grid lg:grid-cols-8 mb-3 gap-4 pe-0.5'>
                    {/* Apparel Images */}
                    {item.images.length > 0 && (
                        <>
                        <div className='relative col-span-8 rounded-md lg:hidden flex justify-center'>
                            {/* Render product details */}
                            {/* Add a carousel for images inside current div */}
                            <ProductCarousel images={item.images} video={item.video ? item.video : undefined}>
                                {item.images.map((image: {url: string, altText: string, width: number, height: number}, index: number) => (
                                    <div key={index} 
                                        className={`overflow-hidden w-full h-full`}
                                        >
                                        <img
                                            src={image.url}
                                            alt={image.altText}
                                            className='pointer-events-none object-cover w-full h-full'
                                        />
                                        {image.altText && image.altText.includes('Size') && (
                                            <div className={`${darkMode ? 'bg-stone-900/95 dark-text' : 'light-text bg-white/95'} rounded-md flex justify-end items-center absolute bottom-0 right-0 h-fit w-fit text-sm p-1`}>
                                                {image.altText.split('/')[0]}
                                                <br></br>
                                                {image.altText.split('/')[1]}
                                            </div>
                                        )}
                                        
                                    </div>
                                ))}
                                {item.video && item.video.map((vid: any, index: number) => (
                                    <section
                                        key={index}
                                        className={`overflow-hidden w-full h-full`}>
                                        <Suspense fallback={<p className='h-full w-full flex justify-center items-center text-center'>Loading video...</p>}>
                                    
                                                <VideoComponent 
                                                    url={vid.url} 
                                                    alt={vid.alt} 
                                                    width={vid.width}
                                                    height={vid.height}
                                                    type={'video/mp4'}/>
                                            
                                        </Suspense>
                                    </section>
                                )
                                )}
                            </ProductCarousel>
                            
                        </div>

                        {/* Large screen size and up */}
                        <div className='relative col-span-4 rounded-lg overflow-hidden max-lg:hidden grid grid-cols-2 flex justify-center items-center'>
                            {/* Render product details */}
                            {item.images.map((image: {url: string, altText: string, width: number, height: number}, index: number) => (
                                <div key={index} className={`w-full h-full ${image.height > image.width ? 'aspect-4/5' : 'aspect-8/5' } flex justify-center items-center relative`}>
                                    <img
                                        src={image.url}
                                        alt={image.altText || `Image of the ${item.title}`}
                                        className='mx-auto object-cover h-full w-full'
                                        onClick={() => {
                                            setIndex(index);
                                            setShowImages(true);
                                            setImages(item.images);
                                        }}
                                    />
                                    
                                    {image.altText && image.altText.includes('Size') && (
                                        <div className={`flex justify-end items-center absolute bottom-0 right-0 h-fit w-fit text-xs p-1 rounded-md ${darkMode ? 'bg-stone-900/60 dark-text' : 'light-text bg-white/60'}`}>
                                            {image.altText.split('/')[0]}
                                            <br></br>
                                            {image.altText.split('/')[1]}
                                        </div>
                                    )}
                                </div>
                                
                            ))}
                            {item.video && (
                                item.video.map((vid: any, index: number) => (
                                    <section
                                        key={index}
                                        className={`overflow-hidden w-full h-full ${(vid.width > vid.height) ? "aspect-10/7" : "aspect-5/6"}`}>
                                        <Suspense fallback={<p className='h-full w-full flex justify-center items-center text-center'>Loading video...</p>}>
                                            
                                                <VideoComponent 
                                                    url={vid.url} 
                                                    alt={vid.alt} 
                                                    width={vid.width}
                                                    height={vid.height}
                                                    type={'video/mp4'}/>
                                            
                                        </Suspense>
                                    </section>
                                ))
                            )}
                        </div>
                        </>
                    )}
                        
                    <div className={`sticky top-[80px] p-2 lg:p-0 col-span-8 lg:col-span-4 h-fit w-full relative gap-3`}>
                        <div className='w-full'>
                            <h3 className="text-3xl font-bold">{item.title}</h3>
                            <p className={`my-3 text-xl ${Number(item.price) > 0 ? '':'hidden'}`}>{currFormat.format(Number(item.price))}</p>
                            <p className={`my-3 text-xl ${Number(item.price) <= 0.00 ? '':'hidden'}`}>{`A Gift from Yoyo! a.k.a it's Free!`}</p>
                        </div>
                    
                        {/* Apparel Colors */}
                        {item.variants?.length > 0 && item.variants[0].color && (
                            <>
                                <div className={`flex items-center text-lg gap-2`}>
                                    {`Color: `}
                                    <p className={`${!selectedColor ? 'hidden':''}`}>{selectedColor}</p>
                                </div>
                                <div className='flex items-center'>
                                {item.variants.map((variant: any, index: number) => {
                                    if (!checkColor(variant.color)) {
                                        colors.add(variant.color);
                                        const color: any = colorList.get(variant.color);
                                        return (
                                            <button
                                                key={index}
                                                style={{ backgroundColor: color }}
                                                className={`bg-[${color}] rounded-full border-3 me-2 p-2 w-10 h-10 text-sm font-semibold text-black shadow-xs hover:border-stone-800 transition duration-300 focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-stone-600 ${
                                                    selectedColor === variant?.color ? 'border-stone-800' : 'border-stone-300'
                                                }`}
                                                onClick={
                                                    () => {
                                                        handleColorSelection(variant.color)
                            
                                                    }
                                                }
                                                disabled={variant.quantity <= 0}
                                            >  
                                            </button>
                                        );
                                    }
                                    })}
                                </div>
                            </>
                        )}
                    
                        {item.variants?.length > 0 && item.variants[0].size && (
                            <>
                                <div className={`flex items-center text-lg gap-2`}>
                                    {`Size: `}
                                    <p className={`${!selectedSize ? 'hidden':''}`}>{selectedSize}</p>
                                </div>
                                <div className='flex items-center'>
                                    {item.variants.map((variant: any, i: number) => {
                                        const sizing: string = variant.size;
                                        if (!checkSize(sizing)) {
                                            sizes.add(sizing)
                                            return (
                                                <button
                                                    key={i}
                                                    className={`rounded-full border-2 ${darkMode ? 'border-stone-300' : 'border-stone-600'} me-1 p-2 w-10 h-10 text-sm font-semibold shadow-xs 
                                                    ${
                                                        variant.quantity <= 0 ? 'bg-gray-400 text-gray-600 cursor-not-allowed' : `${darkMode ? "dark-text bg-stone-500 hover:bg-stone-800" : "light-text bg-stone-200 hover:bg-stone-500"} transition duration-300 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600`
                                                    } ${
                                                        selectedSize === sizing ? 'bg-stone-800 text-white' : ''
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
                        <div className='w-full flex gap-2 mt-8'>
                            {(!hasNoVariants() || (item.variants[0]?.color || item.variants[0]?.size)) && (
                                <>
                                <div className="flex items-center">
                                    <select
                                    id="quantity"
                                    name="quantity"
                                    value={quantity}
                                    onChange={handleQuantitySelection}
                                    className="w-16 h-full border border-gray-300 rounded-lg p-1 text-center"
                                    >
                                    {[...Array(5)].map((_, i) => {
                                        const quantity = i + 1;
                                        const inventory = item.variants.filter((variant: any) => variant.title === `${selectedSize} / ${selectedColor}`);

                                        const inventoryByColorOnly = item.variants.filter((variant: any) => variant.title === `${selectedColor}`);
                                        
                                        if (inventory && item.variants[0].size && item.variants[0].color) {
                                            return (
                                                <option
                                                key={quantity}
                                                value={quantity}
                                                disabled={(!selectedColor && !selectedSize) || (inventory[0] && inventory[0].quantity < quantity)}
                                                >
                                                {quantity}
                                                </option>
                                            );
                                        }
                                        
                                        if (inventoryByColorOnly && !item.variants[0].size && item.variants[0].color) {
                                            return (
                                                <option
                                                key={quantity}
                                                value={quantity}
                                                disabled={(!selectedColor) || (inventoryByColorOnly[0] && inventoryByColorOnly[0].quantity < quantity)}
                                                >
                                                {quantity}
                                                </option>
                                            );
                                        }
                                        
                                        })}

                                    </select>
                                </div>
                                <button
                                    className={`rounded-lg flex items-center justify-center grid grid-cols-6 w-2/5 p-2 text-md font-semibold text-white shadow-xs bg-red-800/50 transition duration-300 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600 
                                        ${
                                            item.variants[0].size && item.variants[0].color 
                                                ? ((!selectedColor || !selectedSize) ? 'opacity-50 pointer-events-none' : 'opacity-100 hover:bg-red-800') : (!selectedColor) ? 'opacity-50 pointer-events-none' : 'opacity-100 hover:bg-red-800' }`}
                                    disabled={
                                        item.variants[0].size && item.variants[0].color ?
                                        (item.variants && 
                                            item.variants.length === 0
                                                ? (!selectedSize && !selectedColor) 
                                                    : !selectedColor || !selectedSize)
                                            : !selectedColor
                                        
                                    }
                                    onClick={(e) => {
                                        e.preventDefault();
                                        addItemToCart();
                                    }}
                                    >
                                    <div className='col-span-6 flex justify-center items-center min-h-full'>
                                        {isLoading ? <LoadingIcon/> : `${item.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}`}
                                    </div>
                                </button>
                                </>
                            )}
                            {(hasNoVariants() || (!item.variants[0].size && !item.variants[0].color)) && (
                                <>
                                <div className="flex items-center">
                                    <select
                                    id="quantity"
                                    name="quantity"
                                    value={quantity}
                                    onChange={handleQuantitySelection}
                                    className="w-16 h-full border border-gray-300 rounded-lg p-1 text-center"
                                    >
                                    {[...Array(5)].map((_, i) => {
                                        const quantity = i + 1;
                                        
                                        return (
                                            <option
                                            key={quantity}
                                            value={quantity}
                                            disabled={(item.inventoryAvailable && item.inventoryAvailable < quantity)}
                                            >
                                            {quantity}
                                            </option>
                                        );
                                        })}

                                    </select>
                                </div>
                                <button
                                    className={`rounded-lg flex items-center justify-center grid grid-cols-6 bg-red-800/50 w-3/5 p-2 text-md font-semibold text-white shadow-xs hover:bg-red-800 transition duration-300 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600 ${quantity <= 0 || item.quantity < quantity ? 'opacity-50 pointer-events-none':'opacity-100'}`}
                                    disabled={
                                        item.quantity < quantity
                                    }
                                    onClick={(e) => {
                                        e.preventDefault();
                                        addItemToCart();
                                    }}
                                    >
                                    <div className='col-span-6 flex justify-center items-center min-h-full'>
                                        {isLoading ? <LoadingIcon/> : `${item.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}`}
                                    </div>
                                </button>
                                </>
                            )}
                        </div>
                        {/* Product Description: Need to make components for product description and add to cart button */}
                        
                        <div className={`w-full h-full mt-6 mb-3 flex flex-col items-start`}>
                            <MainProductDescription description={item.description} isApparel={item.tags.includes('apparel')} collectionHandle={item.collection.handle}/>
                        </div>
                    </div>
                </div>
                
                {/* Product Recommendations */}
                {/* <div className={`h-fit w-full text-lg mx-auto flex items-start mt-12 mb-3 px-1 ${darkMode ? 'dark-text' : 'light-text'}`}>
                    <div className="w-full text-xl lg:text-3xl font-normal">
                        {`Yoyo thinks you'll also like: `}
                    </div>
                </div>
                <div className={`w-1/3 h-0.75 bg-black/10 mb-2 ms-2 rounded-xl me-auto`} id="divider"/>
                <FadeInImage>
                <div className={`grid grid-cols-1 h-full w-full text-lg mx-auto flex justify-center items-start`}>
                    <ScrollingCarousel addClass='' numPerSlide={5} mobileSlide={2}>
                    {recommendations.map((product: any) => (
                        <div className={`px-0.5 w-full h-full`} key={product.id}>
                            <div className={`relative text-center h-full`} 
                                key={product.id}
                            >
                                <div className={`z-1000 w-1/2 rounded-md absolute top-0 right-0 p-2 m-1 text-white bg-red-800 pointer-events-none ${!product.available ? '' : 'hidden'}`}>Sold Out!</div>
                                
                                <div className={`flex justify-center overflow-hidden`}>
                                <Link className='w-full flex justify-center' href={`/collections/${product.collection}/${product.handle}`} passHref>
                                
                                <div className={`relative flex justify-center items-center aspect-9/10 h-full`}>
                                    
                                    <img 
                                    src={product.images[0].url} 
                                    alt={product.images[0].altText} 
                                    className={`${'object-cover'} rounded-md h-full w-full transition-opacity duration-500 ease-in-out sm:hover:opacity-0`}
                                    />
                                    
                                    <img 
                                    src={product.images[1].url} 
                                    alt={product.images[1].altText} 
                                    className={`rounded-md object-cover max-sm:hidden absolute top-0 left-0 w-full h-full opacity-0 transition-opacity duration-125 ease-in-out bg-white sm:hover:opacity-100`}
                                    />
                                </div>
                                </Link>
                                </div>
                                <div className={`${darkMode ? 'dark-text' : 'light-text'} flex w-full p-1 text-sm gap-2`}>
                                    <div className="text-stone-700 me-auto lg:text-sm text-start">{product.name}</div>
                                    <div className="text-stone-700 ms-auto lg:text-sm">{currFormat.format(Number(product.price))}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                    </ScrollingCarousel>
                </div>
                </FadeInImage> */}
            </div>
            <BottomPagePopUp>
                <div className='flex flex-col justify-center w-full'>
                    <div className='flex w-full items-center'>
                        <div className={`p-3 gap-2 w-full relative`}>
                            <div className='w-full flex items-center gap-3 text-black'>
                                <Image 
                                    src={item.images[0].url}
                                    alt={item.images[0].altText}
                                    width={100}
                                    height={1}
                                    className='rounded-[8px] overflow-hidden aspect-square object-cover'
                                />
                                <div className='w-full flex flex-col justify-center gap-1 text-black'>
                                    <h3 className="font-bold">{item.title}</h3>
                                    <p className={`text-sm ${Number(item.price) > 0 ? '':'hidden'}`}>{currFormat.format(Number(item.price))}</p>
                                    <p className={`text-sm ${Number(item.price) <= 0.00 ? '':'hidden'}`}>{`A Gift from Yoyo! a.k.a it's Free!`}</p>
                                </div>
                                
                            </div>
                            
                        </div>
                        <div className='w-full flex gap-2 p-6'>
                            {(!hasNoVariants() || (item.variants[0]?.color || item.variants[0]?.size)) && (
                                <>
                                
                                <button
                                    className={`rounded-lg flex items-center justify-center grid grid-cols-6 w-full p-2 text-md font-semibold text-white shadow-xs bg-red-800/50 transition duration-300 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600 
                                        ${
                                            item.variants[0].size && item.variants[0].color 
                                                ? ((!selectedColor || !selectedSize) ? 'opacity-50 pointer-events-none' : 'opacity-100 hover:bg-red-800') : (!selectedColor) ? 'opacity-50 pointer-events-none' : 'opacity-100 hover:bg-red-800' }`}
                                    disabled={
                                        item.variants[0].size && item.variants[0].color ?
                                        (item.variants && 
                                            item.variants.length === 0
                                                ? (!selectedSize && !selectedColor) 
                                                    : !selectedColor || !selectedSize)
                                            : !selectedColor
                                        
                                    }
                                    onClick={(e) => {
                                        e.preventDefault();
                                        addItemToCart();
                                    }}
                                    >
                                    <div className='col-span-6 flex justify-center items-center min-h-full'>
                                        {isLoading ? <LoadingIcon/> : `${item.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}`}
                                    </div>
                                </button>
                                <div className="flex items-center">
                                    <select
                                    id="quantity"
                                    name="quantity"
                                    value={quantity}
                                    onChange={handleQuantitySelection}
                                    className="w-16 h-full border border-stone-400/80 rounded-lg p-1 text-center"
                                    >
                                    {[...Array(5)].map((_, i) => {
                                        const quantity = i + 1;
                                        const inventory = item.variants.filter((variant: any) => variant.title === `${selectedSize} / ${selectedColor}`);

                                        const inventoryByColorOnly = item.variants.filter((variant: any) => variant.title === `${selectedColor}`);
                                        
                                        if (inventory && item.variants[0].size && item.variants[0].color) {
                                            return (
                                                <option
                                                key={quantity}
                                                value={quantity}
                                                disabled={(!selectedColor && !selectedSize) || (inventory[0] && inventory[0].quantity < quantity)}
                                                >
                                                {quantity}
                                                </option>
                                            );
                                        }
                                        
                                        if (inventoryByColorOnly && !item.variants[0].size && item.variants[0].color) {
                                            return (
                                                <option
                                                key={quantity}
                                                value={quantity}
                                                disabled={(!selectedColor) || (inventoryByColorOnly[0] && inventoryByColorOnly[0].quantity < quantity)}
                                                >
                                                {quantity}
                                                </option>
                                            );
                                        }
                                        
                                        })}

                                    </select>
                                </div>
                                </>
                            )}
                            {(hasNoVariants() || (!item.variants[0].size && !item.variants[0].color)) && (
                                <>
                                
                                <button
                                    className={`rounded-lg flex items-center justify-center grid grid-cols-6 bg-red-800/50 w-full p-2 text-md font-semibold text-white shadow-xs hover:bg-red-800 transition duration-300 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600 ${quantity <= 0 || item.quantity < quantity ? 'opacity-50 pointer-events-none':'opacity-100'}`}
                                    disabled={
                                        item.quantity < quantity
                                    }
                                    onClick={(e) => {
                                        e.preventDefault();
                                        addItemToCart();
                                    }}
                                    >
                                    <div className='col-span-6 flex justify-center items-center min-h-full'>
                                        {isLoading ? <LoadingIcon/> : `${item.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}`}
                                    </div>
                                </button>
                                <div className="flex items-center">
                                    <select
                                    id="quantity"
                                    name="quantity"
                                    value={quantity}
                                    onChange={handleQuantitySelection}
                                    className="w-16 h-full border border-gray-300 rounded-lg p-1 text-center"
                                    >
                                    {[...Array(5)].map((_, i) => {
                                        const quantity = i + 1;
                                        
                                        return (
                                            <option
                                            key={quantity}
                                            value={quantity}
                                            disabled={(item.inventoryAvailable && item.inventoryAvailable < quantity)}
                                            >
                                            {quantity}
                                            </option>
                                        );
                                        })}

                                    </select>
                                </div>
                                </>
                            )}
                        </div>
                    </div>

                    <span className={`w-4/5 bg-stone-800/80 h-0.25 mx-auto rounded-lg ${(item.variants[0]?.color || item.variants[0]?.size) ? "" : "hidden"}`} />

                    {(!hasNoVariants() || (item.variants[0]?.color || item.variants[0]?.size)) && (
                    <>
                    
                    <div className='gap-5 mx-auto flex justify-center items-center h-fit p-2'>
                        {/* Apparel Colors */}
                        <section className={`mx-auto flex flex-col gap-0.5 w-1/2 items-end ${item.variants[0].color ? "" : "hidden"}`}>
                            {item.variants?.length > 0 && item.variants[0].color && (
                                <>
                                    <div className={`flex items-center gap-2 text-black text-sm`}>
                                        {`Color: `}
                                        <div className='flex items-center'>
                                        {Array.from(colors).map((color: string, index) => {
                                                return (
                                                    <button
                                                        key={index}
                                                        style={{ backgroundColor: colorList.get(color) }}
                                                        className={`bg-[${colorList.get(color)}] rounded-full border-3 me-2 p-2 w-8 h-8 text-sm font-semibold text-black shadow-xs hover:border-stone-800 transition duration-300 focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-stone-600 ${
                                                            selectedColor === color ? 'border-stone-800' : 'border-stone-300'
                                                        }`}
                                                        onClick={
                                                            () => {
                                                                handleColorSelection(color)
                                    
                                                            }
                                                        }
                                                        disabled={quantity <= 0}
                                                    >  
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        
                                    </div>
                                    
                                    
                                </>
                            )}
                        </section>
                        <div className={`mx-auto w-0.25 h-8 bg-black/50 rounded-md m-3 ${(!item.variants[0].size || !item.variants[0].color) ? "hidden" : ""}`} />
                        <section className={`mx-auto flex gap-2 w-1/2 ${item.variants[0].size ? "" : "hidden"}`}>
                            {item.variants?.length > 0 && item.variants[0].size && (
                                <>
                                    <div className={`flex items-center text-black gap-2 text-sm`}>
                                        {`Size: `}
                                    </div>
                                    <div className='flex items-center'>
                                        {item.variants.map((variant: any, i: number) => {
                                            const sizing: string = variant.size;
                                                return (
                                                    <button
                                                        key={i}
                                                        className={`rounded-full border-2 ${darkMode ? 'border-stone-300' : 'border-stone-600'} me-1 p-2 w-8 h-8 text-xs font-semibold shadow-xs 
                                                        ${
                                                            variant.quantity <= 0 ? 'bg-gray-400 text-gray-600 cursor-not-allowed' : `${darkMode ? "dark-text bg-stone-500 hover:bg-stone-800" : "light-text bg-stone-200 hover:bg-stone-500"} transition duration-300 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600`
                                                        } ${
                                                            selectedSize === sizing ? 'bg-stone-800 text-white' : ''
                                                        }`
                                                        }
                                                        disabled={!(variant.quantity > 0)}
                                                        onClick={() => handleSizeSelection(sizing)}
                                                    >
                                                        {sizing}
                                                    </button>
                                                )
                                            }
                                        )
                                        }
                                    </div>
                                </>
                            )}
                        </section>
                    </div>
                    </>
                    )}
                </div>
            </BottomPagePopUp>
        </div>
        
        </>
    );
}

export default SingleProductCard;