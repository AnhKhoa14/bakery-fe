import Container from "@/components/Container";
import FooterTop from "@/components/FooterTop";
import Logo from "@/components/Logo";
import SocialMedia from "@/components/SocialMedia";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SubText, SubTitle } from "@/components/ui/text";
import { customerServiceData, quickLinksData } from "@/constants/data";
import { Locate, Mail, Phone, Timer } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white border-t">
      <Container>
        <FooterTop />
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <SubText>
              Sweet beginnings in 2025, crafting every treat with love and the
              freshest ingredients.
            </SubText>
            <SocialMedia
              className="text-darkColor/60"
              iconClassName="border-darkColor/60 hover:border-shop_light_brown hover:text-shop_light_brown"
              tooltipClassName="bg-darkColor text-white"
            />
          </div>
          <div>
            <SubTitle>Quick Link</SubTitle>
            <ul className="space-y-3 mt-4">
              {quickLinksData?.map((item) => (
                <li key={item?.title} className="my-2">
                  <Link
                    href={item.href}
                    className="hover:text-shop_light_brown hoverEffect font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SubTitle>Categories</SubTitle>
            <ul className="space-y-3 mt-4">
              {customerServiceData?.map((item) => (
                <li key={item?.title} className="my-2">
                  <Link
                    href={`/categories/${item.href}`}
                    className="hover:text-shop_light_brown hoverEffect font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <SubTitle>Stay Sweet with Our Newsletter</SubTitle>
            <SubText>
              Get the latest updates on new products, special offers, and baking
              tips
            </SubText>
            <form action="" className="space-y-3">
              <Input placeholder="Email" type="email" required />
              <Button type="submit" className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        <div className="py-6 border-t text-center text-sm text-gray-600">
          <div>
            © {new Date().getFullYear()} <Logo className="text-sm" />. All
            rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
