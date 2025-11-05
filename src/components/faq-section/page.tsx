"use client";
import React, { useState } from "react";
import { Button } from "@/src/components/common/Button";

type FAQCategory = "general" | "pricing" | "other";

const FAQSection = () => {
  const faqs: Record<FAQCategory, { question: string; answer: string }[]> = {
    general: [
      {
        question: "What services do you provide?",
        answer:
          "We provide event planning, corporate setups, podcast space, singing and gathering facilities tailored to your needs."
      },
      {
        question: "How do I book a service?",
        answer:
          "You can book through our website by selecting your desired service, location, and time slot, then proceed with payment."
      },
      {
        question: "Can I customize my plan?",
        answer:
          "Yes, we offer flexible customization options depending on your requirements. Just select 'Choose a Plan' and explore the options."
      }
    ],
    pricing: [
      {
        question: "What is the cost of a service?",
        answer:
          "The cost depends on the service you choose. Please refer to the pricing page for more details."
      },
      {
        question: "Do you offer discounts?",
        answer:
          "Yes, we offer seasonal discounts and special offers for regular customers."
      }
    ],
    other: [
      {
        question: "How can I contact customer support?",
        answer:
          "You can reach customer support via our contact page or by calling our hotline."
      },
      {
        question: "Where are your services available?",
        answer:
          "We provide services in multiple cities across the country. Check the locations on our website for more details."
      }
    ]
  };

  const [selectedCategory, setSelectedCategory] =
    useState<FAQCategory>("general");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      className="flex justify-center bg-white px-4 sm:px-6 py-8 sm:py-10"
      id={"faq-section"}
    >
      <div className="bg-[#CCCCCC] p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg w-full max-w-6xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6 sm:mb-8">
          Frequently Asked Questions
        </h2>

        {/* Category Buttons */}
        <div className="flex justify-center gap-3 sm:gap-4 flex-wrap mb-6 sm:mb-8">
          {(["general", "pricing", "other"] as FAQCategory[]).map(
            (category) => (
              <Button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setOpenIndex(null);
                }}
                variant={
                  selectedCategory === category ? "primary" : "secondary"
                }
                className={`px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[#FF851B] text-white shadow-md hover:shadow-lg hover:bg-[#E67E1A]"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            )
          )}
        </div>

        {/* FAQ List */}
        <div className="space-y-4 sm:space-y-6">
          {faqs[selectedCategory].map((faq, index) => (
            <div
              key={index}
              className="bg-white/50 rounded-xl p-4 sm:p-5 transition-all duration-300 hover:bg-white/70"
            >
              <div className="cursor-pointer" onClick={() => toggleFAQ(index)}>
                <div className="flex justify-between items-center">
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                    {index + 1}. {faq.question}
                  </h3>
                  <span
                    className={`text-xl transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </div>
              </div>
              {openIndex === index && (
                <div className="mt-4 pl-6 border-l-2 border-[#FF851B]">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
