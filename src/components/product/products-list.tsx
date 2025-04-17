import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Product } from "@/app/types/dataType";

type ProductListProps = {
  products?: Product[];
};

const ProductsList: React.FC<ProductListProps> = ({ products = [] }) => {
  return (
    <div className="">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {products.length === 0 ? (
          <div className="text-center text-xl text-gray-500">
            No products found.
          </div>
        ) : (
          products.map((product, index) => (
            <div
              key={index}
              className="bg-white p-1 shadow-md text-start space-y-2"
            >
              <div className="">
                <Link href={`/products/${product.handle}`}>
                  <Image
                    width={600}
                    height={600}
                    src={product?.imageUrl || "/images/no-image.png"}
                    alt={product.productTitle}
                    className="w-full h-64 object-cover"
                  />
                </Link>
              </div>

              <Link
                href={`/products/${product.handle}`}
                className="text-lg font-semibold font-oxygen"
              >
                {product.productTitle}
              </Link>
              <p className="text-gray-500"> ${product.variants?.[0]?.price}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductsList;
