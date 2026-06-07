const BASE_URL = 'https://fakestoreapi.com';

export const getAllProducts = async () =>{
    const response = await fetch(`${BASE_URL}/products`);
    const data = await response.json();
    return data;
}

export const getProductById = async(id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    const data = await response.json();
    return data;
}