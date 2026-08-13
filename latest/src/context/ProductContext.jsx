import React, { createContext, useContext, useMemo, useState } from 'react'
import { ProductData } from '../data/ProductData'



export const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
    const [product, setProduct] = useState(ProductData);
    const [selectBrand, setSelectBrand] = useState("All");
    const [selectCategory, setSelectCategory] = useState("All");

    const filterProduct = useMemo(() => {
        return product.filter((item) => {
            const brandMatch = selectBrand === "All" || item.brand === selectBrand;

            const categoryMatch = selectCategory === "All" || item.category === selectCategory;

            return brandMatch && categoryMatch;
        });
    }, [product, selectBrand, selectCategory]);

    return (

        <ProductContext.Provider
            value={{
                product,
                setProduct,
                filterProduct,
                selectBrand,
                selectCategory,
                setSelectBrand,
                setSelectCategory
            }}
        >
            {children}
        </ProductContext.Provider>
    );
};


export const useProductContext = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error("useProductContext must be used within a ProductProvider");
    }
    return context;
};