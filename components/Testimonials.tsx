import { Card, CardContent } from "@/components/ui/card";
import { SubTitle, Title } from "@/components/ui/text";
import { Quote, Star } from "lucide-react";
import Image from "next/image";
import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Wedding Client",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1597672468179-aa540e33bf5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBjdXN0b21lciUyMGhhcHB5fGVufDF8fHx8MTc1ODcxMjExM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      testimonial:
        "Sweet Dreams Bakery made our wedding cake dreams come true! The design was absolutely stunning and the taste was even better. All our guests are still talking about it!",
      date: "2 weeks ago",
    },
  ];
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Title className="text-3xl lg:text-4xl font-bold text-amber-900 mb-4">
            What Our Customers Say
          </Title>
          <SubTitle className="text-shop_light_brown text-lg max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their sweet
            moments
          </SubTitle>
          <div className="flex items-center justify-center mt-6">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-6 w-6 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <span className="ml-3 text-2xl font-bold text-amber-900">4.9</span>
            <span className="ml-2 text-amber-700">
              out of 5 based on 1,247 reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-amber-50 to-rose-50"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <Quote className="h-8 w-8 text-rose-300" />
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 mb-6 line-clamp-4">
                  &ldquo;{testimonial.testimonial}&rdquo;
                </p>

                <div className="flex items-center space-x-3">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover border-2 border-rose-200"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-amber-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-amber-600">{testimonial.role}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {testimonial.date}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Customer Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-600 mb-2">1,247</div>
            <div className="text-amber-700">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-600 mb-2">98%</div>
            <div className="text-amber-700">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-600 mb-2">15+</div>
            <div className="text-amber-700">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rose-600 mb-2">50+</div>
            <div className="text-amber-700">Product Varieties</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
