"use server"

// import Client from 'shopify-buy';
import { createStorefrontApiClient as shopify } from '@shopify/storefront-api-client';
import { cookies } from 'next/headers';
import { 
  productsQuery,
  collectionNamesQuery,
  collectionsInfoQuery,
  collectionByHandle,
  productByHandle,
  createCartMutation,
  validateCartQuery
} from './queries';

const shopify_domain = process.env.SHOPIFY_STORE_DOMAIN;
const shopify_token = process.env.SHOPIFY_TOKEN;

const client = shopify({
  storeDomain: shopify_domain!,
  publicAccessToken: shopify_token!,
  apiVersion: '2025-01',
});


async function getProducts(): Promise<any[]> {
  const { data, errors } = await client.request(productsQuery);
  try {
    const products = data.products.edges.map((item: any) => {
      const collection = item.node.collections.edges[0];
      const price = item.node.priceRange.maxVariantPrice.amount;
      const images = item.node.images.edges.map((image: any) => ({
        url: image.node.originalSrc,
        altText: image.node.altText,
      }));
      
      if (collection === undefined) {
        return '';
      }

      if (price === undefined) {
        return -1; // -1 catches that a price was not assigned, use later to catch errors for pricing
      }

      return {
        id: item.node.id, //product id in shopify
        name: item.node.title, //product title in shopify
        handle: item.node.handle, // product handle in shopify
        collection: collection.node.handle, //collection handle
        collectionTitle: collection.node.title,
        inventoryCount: item.node.totalInventory, //total inventory in stock
        available: item.node.totalInventory > 0, //checks if item is available
        price: Number(price).toFixed(2) || 0, //price assigned in shopify
        description: item.node.description, //description assigned to product in shopify
        images: images, //array of images related to shopify product
      }; 
    })
    
    return products.reverse(); // allow to display in reverse order from upload order
  } catch (error) {
    throw errors;
  }
};

export async function getAllProductsHelper() {
  const products = await getProducts();
  return products;
}

async function getCollectionNames(): Promise<string[]> {
  const { data, errors } = await client.request(collectionNamesQuery);
  try {
    const collectionNames = data.collections.edges.map((names: any) => {
        return {
          id: names.node.id,
          handle: names.node.handle,
          title: names.node.title
        }
      })

    return collectionNames;
    
  } catch (error) {
    console.error('Error fetching collection:', errors);
    throw errors;
  }
}

export async function getCollectionNamesHelper() {
  const collections = await getCollectionNames();
  return collections;
}

async function getCollectionInfo(): Promise<string[]> {
  const { data, errors } = await client.request(collectionsInfoQuery);
  try {
    const collectionDisplay = data.collections.edges.map((collection: any) => {
      return {
        handle: collection.node.handle,
        title: collection.node.title,
        imgSrc: collection.node.image.url,
        imgAlt: collection.node.image.altText
      }
    })
    return collectionDisplay;
  } catch (error) {
    console.error('Error fetching collection:', errors);
    throw errors;
  }
}

export async function getCollectionInfoHelper() {
  const collectionInfo = await getCollectionInfo();
  return collectionInfo;
}

async function getCollectionByHandle(handle: string): Promise<any[]> {
  const collectionHandleQuery: string = collectionByHandle(handle);
  const { data, errors } = await client.request(collectionHandleQuery);
  try {
    const products = data.collection.products.edges.map((product: any) => {
      const info = product.node;
      const itemPrice = Number(info.priceRange.maxVariantPrice.amount).toFixed(2);
      const imageList = info.images.nodes.map((image: any) => {
        return {
          url: image.url,
          altText: image.altText
        }
      })

      return {
        id: info.id,
        title: info.title,
        handle: info.handle,
        available: Number(info.totalInventory) > 0,
        price: itemPrice,
        images: imageList,
        collection: handle,
        collectionImg: data.collection.image.url,
        collectionAlt: data.collection.image.altText,
        collectionTitle: data.collection.title,
      }
    }
  )
    return products;
  } catch (error) {
    throw errors;
  }
};

export async function getCollectionProductsHelper(handle: string) {
  const products = await getCollectionByHandle(handle);
  return products;
}

async function getProductByHandle(handle: string): Promise<any> {
  const singleProductQuery: string = productByHandle(handle);
  const { data, errors } = await client.request(singleProductQuery);
  try {
    if (data.product.tags.includes('no-variants')) {
      const images = data.product.images.edges.map((image: any) => {
        return {
          url: image.node.url,
          altText: image.node.altText
        }
      });
      const price = Number(data.product.priceRange.maxVariantPrice.amount).toFixed(2);
      const collection = {
        title: data.product.collections.edges[0].node.title,
        handle: data.product.collections.edges[0].node.handle
      }

      const variantOptions = {
        id: data.product.id,
        title: data.product.title,
        quantity: data.product.totalInventory
      };
    
      return {
        id: data.product.id,
        title: data.product.title,
        quantity: data.product.totalInventory,
        description: data.product.description,
        collection: collection,
        price: price,
        variants: variantOptions,
        images: images,
        type: data.product.productType,
        tags: data.product.tags
      };
    }

    const images = data.product.images.edges.map((image: any) => {
      return {
        url: image.node.url,
        altText: image.node.altText
      }
    });
    const price = Number(data.product.priceRange.maxVariantPrice.amount).toFixed(2);
    const collection = {
      title: data.product.collections.edges[0].node.title,
      handle: data.product.collections.edges[0].node.handle
    }

    const variantOptions = data.product.variants.edges.map((option: any) => {
      return {
        id: option.node.id,
        title: option.node.title,
        quantity: option.node.quantityAvailable,
        size: option.node.selectedOptions[0].value,
        color: option.node.selectedOptions[1].value
      };
    });
    
    return {
      id: data.product.id,
      title: data.product.title,
      quantity: data.product.totalInventory,
      description: data.product.description,
      collection: collection,
      price: price,
      variants: variantOptions,
      images: images,
      type: data.product.productType,
      tags: data.product.tags
    };
  } catch(error) {
    console.log(error);
    throw errors;
  };
}

export async function getProductByHandleHelper(handle: string) {
  const item = await getProductByHandle(handle);
  return item;
}

// Cart functions: //

// Function to validate if the checkout session is still active
async function validateCart(): Promise<boolean> {
  const cartID = (await cookies()).has('cartID');
  if (cartID) {
    const validId = (await cookies()).get('cartID')!;
    const cartValidation: string = validateCartQuery(validId.value);
    const { data, errors } = await client.request(cartValidation);
    // Check if the checkout session is completed or invalid
    try {
      const cart = data.cart.id;
      if (cart === null) {
        (await cookies()).delete('cartID');
        return false; // Cart ID does not exist or customer checkout complete on our shopify store
      }
      const urlCheck = (await cookies()).has('checkoutUrl');
      if (urlCheck) {
        (await cookies()).delete('checkoutUrl');
      }
    } catch (error) {
      throw errors;
    }
    return true;
  }
  return false // Cart ID does not exist as a cookie
  
};

async function createCart(itemID: string, quantity: number): Promise<void> {
  const cartMutation: string = createCartMutation(itemID, quantity);
  const { data, errors } = await client.request(cartMutation);
  try {
    const cartID = data.cartCreate.cart.id;
    const checkoutUrl = data.createCart.cart.checkoutUrl;
    (await cookies()).set('cartID', cartID); // set cookie to store cart ID
    (await cookies()).set('checkoutUrl', checkoutUrl); // set checkoutUrl from Shopify
    console.log('cart created and id set. checkout url set.');
    // const lineItems = [
    //   {
    //     quantity: quantity,
    //     merchandiseId: itemID,
    //     image: data.cartCreate.cart.lines.edges.node.merchandise.product.images.edges[0].node.url || '',
    //     imgAltText: data.cartCreate.cart.lines.edges.node.merchandise.product.images.edges[0].node.altText || 'Yoyo forgot what this was supposed to say...',
    //     price: data.cartCreate.cart.lines.edges.node.merchandise.price.amount,
    //     quantityAvailable: data.cartCreate.cart.lines.edges.node.merchandise.quantityAvailable,
    //     collection: data.cartCreate.cart.lines.edges.node.merchandise.product.collections.edges.node.handle
    //   }
    // ];

    // return JSON.stringify(lineItems);
  } catch (error) {
    console.log('There was an error creating the cart', errors);
    throw errors;
  }
}

async function addToCart(
  variantID: string, 
  quantityAdd: number, 
  imageUrl: string,
  collection: string,
  handle: string
  ) {
  const itemToAdd = {
    quantity: quantityAdd,
    merchandiseId: variantID,
    image: imageUrl,
    collection: collection,
    handle: handle
  }

}

// // Updating cart function. Gets checkout ID from cookie that's set in createCheckout
// export async function addToCart(productVariantID: string, quantity: number) {
//   const checkoutID = (await cookies()).get('checkoutID');
//   try {
//     if(!checkoutID || !(await validateCheckout(checkoutID.value))) {
//       await createCheckout(productVariantID, quantity);
//     }
//     else {
//       await client.checkout.addLineItems(checkoutID.value, [{variantId: productVariantID, quantity: quantity}]);
//       console.log("Your cart has been updated.");
//       console.log(productVariantID);
//     }
//   } catch (error) {
//     console.error("An error occurred while adding to the cart:", error);
//     return {error};
//   }
// }

// export async function getItemQuantityCart(variantID: string) {
//   const checkoutID = (await cookies()).get('checkoutID');
//   if (!checkoutID || !(await validateCheckout(checkoutID.value))) {
//     throw new Error('Checkout not found');
//   }

//   const checkout = await client.checkout.fetch(checkoutID.value);
//   const lineItems = checkout.lineItems.filter((item: any) => item.id === variantID);
  
//   return lineItems.length > 0 ? lineItems[0].quantity : 0; // Return the line item if found, otherwise return null
// }

// async function findLineItemCart(variantID: string) {
//   const checkoutID = (await cookies()).get('checkoutID');
//   if (!checkoutID || !(await validateCheckout(checkoutID.value))) {
//     throw new Error('Checkout not found');
//   }

//   const checkout = await client.checkout.fetch(checkoutID.value);
//   const lineItems = checkout.lineItems.filter((item: any) => item.id === variantID);
//   return lineItems.length > 0 ? lineItems[0] : null; // Return the line item if found, otherwise return null
// }


// export async function decrementQuantity(variantID: string) {
//   const lineItem = await findLineItemCart(variantID);
//   if (lineItem && lineItem.quantity > 1) {
//     const updatedQuantity = lineItem?.quantity - 1;
//     updateQuantityinCart(variantID, updatedQuantity);
//   }
// };

// export async function incrementQuantity(variantID: string) {
//   const lineItem = await findLineItemCart(variantID);
//   if (lineItem) {
//     const updatedQuantity = lineItem?.quantity + 1;
//     updateQuantityinCart(variantID, updatedQuantity);
//   }
// };

// export async function updateQuantityinCart(variantID: string, quantity: number) {
//   const checkoutID = (await cookies()).get('checkoutID');
//   if (!checkoutID || !(await validateCheckout(checkoutID.value))) {
//     throw new Error('Checkout ID not found');
//   }
//   const lineItemsToUpdate = [
// 		{ id: variantID, 
//       quantity: quantity },
// 	]
  
//   await client.checkout.updateLineItems(checkoutID.value, lineItemsToUpdate);
  
// }

// export async function removeItemCart(productVariantID: string) {
//   const checkoutID = (await cookies()).get('checkoutID');
//   if(!checkoutID || !(await validateCheckout(checkoutID.value))) {
//     console.log('Nothing here...')
//     return;
//   }
//   try {
//     await client.checkout.removeLineItems(checkoutID.value, [productVariantID]);
//     console.log("Line item removed");
//   } catch (error) {
//     console.error("Error removing line item:", error);
//   }
// }

// export async function displayCart() {
//   const checkoutID = (await cookies()).get('checkoutID');
  
//   if (!checkoutID || !(await validateCheckout(checkoutID.value))) {
//     console.log("nothing here...");
//     return [];
//   }
  
//   try {
//     const checkout = await client.checkout.fetch(checkoutID.value);
//     if (!checkout || !checkout.lineItems || checkout.lineItems.length === 0) {
//       console.log('Cart is empty');
//       return [];
//     }
    
//     const cartItems = await Promise.all(checkout.lineItems
//       .filter((item: any) => item.quantity > 0)
//       .map(async (item: any) => {
//         const hasVariants = item.variant && item.variant.selectedOptions && item.variant.selectedOptions.length > 0;
//         const itemCollection = await getItemCollectionByID(item.variant.product.id);
        
//         return {
//           title: item.title,
//           cartItemID: item.id,
//           variantID: item.variant?.id || null,
//           size: hasVariants ? item.variant.selectedOptions[0]?.value : 'N/A',
//           color: hasVariants ? item.variant.selectedOptions[1]?.value : 'N/A',
//           variantTitle: item.variant?.title || item.title,
//           quantity: item.quantity,
//           price: Number(item.variant?.price?.amount).toFixed(2) || Number(item.price?.amount).toFixed(2),
//           currency: item.variant?.price?.currencyCode || item.price?.currencyCode,
//           image: item.variant?.image?.src || item.image?.src,
//           handle: item.variant.product.handle,
//           collection: itemCollection.collection,
//         };
//       }));

//     return cartItems;
//   } catch (error) {
//     console.error("Error displaying cart:", error);
//     return [];
//   }
// }

// export async function FinalCheckout() {
//   const checkoutID = (await cookies()).get('checkoutID');
//   const shopifyCheckout = await client.checkout.fetch(checkoutID!.value);
  
//   if (shopifyCheckout.webUrl) {
//     return shopifyCheckout.webUrl;
//   }
// }

// export async function FetchPrivacyPolicy() {
//   const privacy = (await client.shop.fetchPolicies()).privacyPolicy?.body!;
//   return privacy;
// }