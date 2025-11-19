"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SubTitle, Title } from "@/components/ui/text";
import React from "react";
import { useRouter } from "next/navigation";
import { Heart, Star } from "lucide-react";
import Image from "next/image";
const ProductBestSeller = () => {
  const router = useRouter();
  const products = [
    {
      id: "1",
      name: "Chocolate Fudge Cake",
      price: 24.99,
      originalPrice: 29.99,
      rating: 4.8,
      reviews: 127,
      image:
        "https://images.unsplash.com/photo-1646082192921-272df4780996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwYmFrZXJ5fGVufDF8fHx8MTc1ODcxMjEwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Rich chocolate cake with fudge frosting",
      badge: "Best Seller",
    },
  ];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "Best Seller":
        return "bg-rose-500 text-white";
      case "New":
        return "bg-green-500 text-white";
      case "Popular":
        return "bg-blue-500 text-white";
      case "Sale":
        return "bg-red-500 text-white";
      case "Fresh":
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Title className="text-3xl lg:text-4xl font-bold text-amber-900 mb-4">
            Best Sellers
          </Title>
          <SubTitle className="text-shop_light_brown text-lg max-w-2xl mx-auto">
            Discover our most loved products, handpicked by our customers
          </SubTitle>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder for best seller products */}
          {products.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden"
              onClick={() => router.push(`/products/${product.id}`)}
            >
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={256}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div
                    className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(
                      product.badge
                    )}`}
                  >
                    {product.badge}
                  </div>
                  <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-rose-50 transition-colors group">
                    <Heart className="h-4 w-4 text-gray-400 group-hover:text-rose-500" />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <h3 className="font-semibold text-lg text-amber-900 mb-1 group-hover:text-rose-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {product.description}
                  </p>

                  {/* Price and Add to Cart */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-rose-600">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="bg-rose-600 hover:bg-rose-700 text-white rounded-full px-4"
                      //   onClick={(e) => handleAddToCart(product, e)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-rose-300 text-rose-600 hover:bg-rose-50 px-8 py-3 rounded-full"
            onClick={() => router.push("/products")}
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductBestSeller;
