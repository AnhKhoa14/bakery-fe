import { SubText, Title } from "@/components/ui/text";
// import { emptyCart } from "@/images";
import { banner_1 } from "@/images";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const HomeBanner = () => {
  return (
    <div
      className="py-16 md:py-0 bg-shop_light rounded-lg px-10 lg:px-24 
flex flex-col md:flex-row items-center justify-between gap-10"
    >
      <div className="space-y-5 pl-4 md:pl-0 text-left">
        <Title>
          Fresh Baked <br />
          Deliciousness <br />
          Everyday
        </Title>

        <SubText className="text-shop_light_brown">
          Discover our artisan-crafted breads, decadent cakes, and sweet treats
          made with love and the finest ingredients. From traditional recipes to
          modern favorites.
        </SubText>

        <div className="flex gap-4">
          <Link
            href={"/products"}
            className="bg-shop_red/90 text-white/90 px-6 py-3 rounded-full text-sm font-semibold hover:bg-shop_dark_red hover:text-white hoverEffect"
          >
            Shop Now
          </Link>

          <Link
            href={"/"}
            className="bg-white text-amber-700/90 px-6 py-3 border border-shop_orange rounded-full text-sm font-semibold hover:bg-shop_light_orange hover:text-black hoverEffect"
          >
            View Menu
          </Link>
        </div>
      </div>

      <Image
        src={banner_1}
        alt="banner"
        width={400}
        height={400}
        className="hidden md:inline-flex rounded-2xl shadow-2xl my-10 object-cover"
      />
    </div>
  );
};

export default HomeBanner;
