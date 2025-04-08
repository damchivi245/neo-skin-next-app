import Image from "next/image";
import React from "react";
import PaginationComponent from "../ui/pagination";
import Link from "next/link";

type Product = {
  name: string;
  price: number;
  image: string;
};

type ProductCarouselProps = {
  products?: Product[];
  items?: number; // Số lượng sản phẩm trên mỗi trang
  currentPage?: number; // Trang hiện tại
};

const ProductsList: React.FC<ProductCarouselProps> = ({
  products = [],
  items = 12, // Mặc định hiển thị 5 sản phẩm trên mỗi trang
  currentPage = 1, // Mặc định trang hiện tại là 1
}) => {
  // Tính toán chỉ số sản phẩm cần hiển thị trong trang hiện tại
  const startIndex = (currentPage - 1) * items;
  const endIndex = currentPage * items;

  // Lọc sản phẩm theo trang hiện tại
  const paginatedProducts = products.slice(startIndex, endIndex);

  return (
    <div className="container mx-auto ">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Hiển thị sản phẩm */}
        {paginatedProducts.map((product, index) => (
          <div
            key={index}
            className=" bg-white p-1 shadow-md text-start space-y-2"
          >
            <div className="">
              <Link href={"/products/:id"}>
                <Image
                  width={400}
                  height={400}
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
              </Link>
            </div>

            <Link href={"/:id"} className="text-lg font-semibold font-oxygen">
              {product.name}
            </Link>
            <p className="text-gray-500">${product.price}</p>
          </div>
        ))}
      </div>

      {/* Phân trang */}
      <div className="flex justify-center space-x-2 mt-4">
        <PaginationComponent />
      </div>
    </div>
  );
};

export default ProductsList;
