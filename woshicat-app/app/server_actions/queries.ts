// Product Related Queries
export const productsQuery = `
  query {
    products(first: 20) {
      edges {
        node {
          id
          handle
          title
          totalInventory
          collections(first: 5) {
            edges {
              node {
                title
                handle
              }
            }
          }
          priceRange {
            maxVariantPrice {
              amount
            }
          }
          description
          images(first: 10) {
            pageInfo {
              hasNextPage
              hasPreviousPage
            }
            edges {
              cursor
              node {
                originalSrc
                altText
              }
            }
          }
        }
      }
    }
  }
`;
export const collectionNamesQuery = `
  query {
    collections(first: 10) {
      edges {
        node {
          id
          handle
          title
        }
      }
    }
  }
`;
export const collectionsInfoQuery = `
  query {
    collections(first: 10) {
      edges {
        node {
          id
          handle
          title
          image {
            url
            altText
          }
        }
      }
    }
  }
`;
export const collectionByHandle = (handle: string) => {
  return (`
    query {
      collection(handle: "${handle}") {
        id
        handle
        title
        image {
          url
          altText
        }
        products(first: 20) {
          edges {
            node {
              id
              title
              handle
              totalInventory
              priceRange {
                maxVariantPrice {
                  amount
                }
              }
              images(first: 50) {
                nodes {
                  url
                  altText
                }
              }
              collections(first: 1) {
                edges {
                  node {
                    handle
                  }
                }
              }
            }
          }
        }
      }
    }
  `)
};
export const productByHandle = (handle: string) => {
  return (
    ` query {
        product(handle: "${handle}") {
          id
          title
          totalInventory
          description
          productType
          tags
          images(first:15) {
            edges {
              node {
                url
                altText
              }
            }
          }
          collections(first: 1) {
            edges {
              node {
                title
                handle
              }
            }
          }
          priceRange {
            maxVariantPrice {
              amount
            }
          }
          variants(first: 10) {
            edges {
              node {
                quantityAvailable
                availableForSale
                id
                title
                price {
                  amount
                }
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
        }
      }
    `
  )
};
// Cart and Checkout Mutations/Queries
export const createCartMutation = (productID: string, quantity: number) => {
  return (
    `
      mutation {
        cartCreate(
          input: {
            lines: [
              {
                quantity: ${quantity}
                merchandiseId: "${productID}"
              }
            ]
          }
        ) {
          cart {
            id
            createdAt
            updatedAt
            checkoutUrl
            lines(first:20) {
              edges {
                node {
                  id
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      quantityAvailable
                      price {
                        amount
                        currencyCode
                      }
                      product {
                        collections(first:1) {
                          edges {
                            node {
                              handle
                            }
                          }
                        }  
                        images(first:1) {
                          edges {
                            node {
                              url
                              altText
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    `
  )
}
export const validateCartQuery = (cartID: string) => {
  return (
    `
      {
        cart(
          id: "${cartID}"
        ) {
          id
          createdAt
          updatedAt
        }
      }
    `
  )
}