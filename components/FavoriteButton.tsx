"use client";
import { Heart } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const FavoriteButton = ({
  showProduct = false,
  product,
}: {
  showProduct?: boolean;
  product?: null | undefined;
}) => {
  const [existingProduct, setExistingProduct] = useState<null | undefined>(
    null
  );
  // useEffect(() => {
  //   const availableItem = favoriteProduct.find(
  //     (item) => item?._id === product?._id
  //   );
  //   setExistingProduct(availableItem || null);
  // }, [product, favoriteProduct]);

  // const handleFavorite = (e: React.MouseEvent<HTMLSpanElement>) => {
  //   e.preventDefault();
  //   if (product?._id) {
  //     addToFavorite(product).then(() => {
  //       toast.success(
  //         existingProduct
  //           ? "Product removed successfully!"
  //           : "Product added successfully!"
  //       );
  //     });
  //   }
  // };
  return (
    <>
      {!showProduct ? (
        <Link href={"/wishlist"} className="group relative">
          <Heart className="w-5 h-5 hover:text-shop_light_brown hoverEffect" />
          <span className="absolute -top-1 -right-1 bg-shop_brown text-white h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">
            {/* {favoriteProduct?.length ? favoriteProduct?.length : 0} */}
          </span>
        </Link>
      ) : (
        <button
          // onClick={handleFavorite}
          className="group relative hover:text-shop_light_brown hoverEffect border border-shop_light_brown/80 hover:border-shop_light_brown p-1.5 rounded-sm"
        >
          {existingProduct ? (
            <Heart
              fill="#3b9c3c"
              className="text-shop_light_brown/80 group-hover:text-shop_light_brown hoverEffect mt-.5 w-5 h-5"
            />
          ) : (
            <Heart className="text-shop_light_brown/80 group-hover:text-shop_light_brown hoverEffect mt-.5 w-5 h-5" />
          )}
        </button>
      )}
    </>
  );
};

export default FavoriteButton;
