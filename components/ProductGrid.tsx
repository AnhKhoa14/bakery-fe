"use client";

import { SubTitle, Title } from "@/components/ui/text";
import Image from "next/image";
import React from "react";
import { banner_1 } from "@/images";
import { productType } from "@/constants/data";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
const ProductGrid = () => {
  const router = useRouter();
  return (
    <section className="py-16 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Title className="text-3xl lg:text-4xl font-bold text-amber-900 mb-4">
            Our Specialties
          </Title>
          <SubTitle className="text-shop_light_brown text-lg max-w-2xl mx-auto">
            Explore our carefully crafted categories, each made with passion and
            the finest ingredients
          </SubTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {productType.map((item, index) => (
            <Card
              key={index}
              className={`${item.bgColor} border-none hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden`}
              onClick={() => router.push(`/products?type=${item.value}`)}
            >
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={banner_1}
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                </div>

                <div className="p-6 text-center">
                  <h3 className={`text-xl font-bold ${item.textColor} mb-2`}>
                    {item.title}
                  </h3>

                  <p className={`${item.textColor} opacity-80 text-sm`}>
                    {item.description}
                  </p>

                  <div
                    className={`mt-4 inline-flex items-center ${item.textColor} hover:underline group-hover:translate-x-1 transition-transform duration-200`}
                  >
                    <span className="text-sm font-medium">Shop Now</span>
                    <ChevronRight size={18} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
