
// import { Button } from "@/src/components/common/Button";
// import Input from "@/src/components/common/input/Input";
// import React from "react";

// const ContactUs = () => {
//   return (
//     <div className="flex flex-col-reverse md:flex-row justify-between p-4 md:p-6 mt-10 md:mt-20">
//       {/* Left Box (Contact Info) */}
//       <div className="w-full md:max-w-4xl bg-white p-6 md:p-8 rounded-xl my-6 md:my-10 md:ml-10">
//         <h2 className="text-3xl font-bold text-[#DE873C] mb-4">Contact Us</h2>
//         <h3 className="text-2xl md:text-4xl font-semibold mb-4">Get In Touch With Us</h3>
//         <p className="text-gray-600 mb-6">
//           We are always here to help you with your queries and concerns. Feel free to reach out to us through any of the methods mentioned below. We look forward to hearing from you!
//         </p>

//         {/* Our Location */}
//         <div className="flex items-start gap-4 my-6">
//           <div className="w-8 h-8 md:w-10 md:h-10 bg-cover bg-center" style={{ backgroundImage: "url('/contact/house.png')" }}></div>
//           <div>
//             <h4 className="font-semibold text-lg md:text-xl">Our Location</h4>
//             <p className="text-gray-600 text-sm md:text-base">1234 Street Name, City, Country</p>
//           </div>
//         </div>

//         {/* Phone Number */}
//         <div className="flex items-start gap-4 my-6">
//           <div className="w-8 h-8 md:w-10 md:h-10 bg-cover bg-center" style={{ backgroundImage: "url('/contact/call.png')" }}></div>
//           <div>
//             <h4 className="font-semibold text-lg md:text-xl">Phone Number</h4>
//             <p className="text-gray-600 text-sm md:text-base">(+91) 999999999</p>
//           </div>
//         </div>

//         {/* Email */}
//         <div className="flex items-start gap-4 my-6">
//           <div className="w-8 h-8 md:w-10 md:h-10 bg-cover bg-center" style={{ backgroundImage: "url('/contact/email.png')" }}></div>
//           <div>
//             <h4 className="font-semibold text-lg md:text-xl">Email Address</h4>
//             <p className="text-gray-600 text-sm md:text-base">contact@company.com</p>
//           </div>
//         </div>
//       </div>

//       {/* Right Box (Form) */}
//       <div className="w-full md:max-w-2xl h-auto bg-white p-6 md:p-8 shadow-lg rounded-xl my-6 md:my-20 md:mr-10">
//         <form>
//           <div className="mb-4">
//             <Input type="text" className="w-full p-3 border rounded-lg" placeholder="Your Name" />
//           </div>
//           <div className="mb-4">
//             <Input type="email" className="w-full p-3 border rounded-lg" placeholder="Your Email" />
//           </div>
//           <div className="mb-4">
//             <Input type="tel" className="w-full p-3 border rounded-lg" placeholder="Your Phone" />
//           </div>
//           <div className="mb-4">
//             <textarea
//               className="w-full p-3 border rounded-lg"
//               placeholder="Your Message"
//               style={{ height: "150px" }}
//             ></textarea>
//           </div>
//           <Button type="submit" className="bg-[#364697] text-white py-2 px-6 rounded-lg">
//             Send Message
//           </Button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;


import React from 'react';
"use client";
import { Button } from "@/src/components/common/Button";
import Input from "@/src/components/common/input/Input";
import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useContact } from "@/src/hooks/useContact";
import toast from "react-hot-toast";

const ContactUsSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  contact: Yup.string().required("Phone is required"),
  message: Yup.string().required("Message is required")
});

const ContactUs = () => {
  const { mutate, isPending } = useContact({
    onSuccess: () => toast.success("Message sent successfully!"),
    onError: () => toast.error("Something went wrong, please try again.")
  });

  return (
    <div className="container mx-auto p-6">
      {/* Contact Us Header */}
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

      {/* Contact Information */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Contact Details</h2>
        <ul className="list-none">
          <li>
            <strong>Email:</strong> <a href="mailto:reventneu@gmail.com" className="text-blue-600">reventneu@gmail.com</a>
          </li>
          <li>
            <strong>Phone:</strong> <a href="tel:+919643987741" className="text-blue-600">+91 9643987741</a>
          </li>
        </ul>
      </section>

      {/* Why Choose Us */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Why Choose Spacely?</h2>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="mr-4">
              <span className="text-4xl">🛋️</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Unique Spaces, Curated for You</h3>
              <p>
                From modern lofts to historic mansions, Spacely connects you with one-of-a-kind venues you won’t
                find anywhere else. Every space is handpicked to inspire creativity, productivity, and unforgettable moments.
              </p>
            </div>
    <div className="flex flex-col-reverse md:flex-row justify-between p-4 md:p-6 mt-10 md:mt-20">
      {/* Left Box (Contact Info) */}
      <div className="w-full md:max-w-4xl bg-white p-6 md:p-8 rounded-xl my-6 md:my-10 md:ml-10">
        <h2 className="text-3xl font-bold text-[#DE873C] mb-4">Contact Us</h2>
        <h3 className="text-2xl md:text-4xl font-semibold mb-4">
          Get In Touch With Us
        </h3>
        <p className="text-gray-600 mb-6">
          We are always here to help you with your queries and concerns...
        </p>

        <div className="flex items-start gap-4 my-6">
          <div
            className="w-8 h-8 md:w-10 md:h-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/contact/house.png')" }}
          ></div>
          <div>
            <h4 className="font-semibold text-lg md:text-xl">Our Location</h4>
            <p className="text-gray-600 text-sm md:text-base">
              1234 Street Name, City, Country
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 my-6">
          <div
            className="w-8 h-8 md:w-10 md:h-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/contact/call.png')" }}
          ></div>
          <div>
            <h4 className="font-semibold text-lg md:text-xl">Phone Number</h4>
            <p className="text-gray-600 text-sm md:text-base">
              (+91) 999999999
            </p>
          </div>
          <div className="flex items-start">
            <div className="mr-4">
              <span className="text-4xl">📅</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Simple, Seamless Booking</h3>
              <p>
                No endless calls or back-and-forth emails. Our platform lets you browse, book, and manage your
                event in just a few clicks—with real-time availability and instant booking options.
              </p>
            </div>
        <div className="flex items-start gap-4 my-6">
          <div
            className="w-8 h-8 md:w-10 md:h-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/contact/email.png')" }}
          ></div>
          <div>
            <h4 className="font-semibold text-lg md:text-xl">Email Address</h4>
            <p className="text-gray-600 text-sm md:text-base">
              contact@company.com
            </p>
          </div>
          <div className="flex items-start">
            <div className="mr-4">
              <span className="text-4xl">💰</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Transparent Pricing, No Surprises</h3>
              <p>
                We believe in honesty. What you see is what you pay—no hidden fees, no inflated rates. Just fair
                pricing for exceptional space.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="mr-4">
              <span className="text-4xl">💬</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Support That Shows Up</h3>
              <p>
                Need help? Our responsive support team is just a message away—before, during, and after your booking.
                We’re here to make sure everything runs smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Address Information */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Spacely Privacy Team</h2>
        <p>
          <strong>Email:</strong> <a href="mailto:reventneu@gmail.com" className="text-blue-600">reventneu@gmail.com</a>
        </p>
        <p>
          <strong>Address:</strong> SITAMARHI, BIHAR
        </p>
      </section>
      {/* Right Box (Formik Form) */}
      <div className="w-full md:max-w-2xl h-auto bg-white p-6 md:p-8 shadow-lg rounded-xl my-6 md:my-20 md:mr-10">
        <Formik
          initialValues={{ name: "", email: "", contact: "", message: "" }}
          validationSchema={ContactUsSchema}
          onSubmit={(values, { resetForm }) => {
            mutate(values, {
              onSuccess: () => resetForm()
            });
          }}
        >
          {({ errors, touched }) => (
            <Form>
              <div className="mb-4">
                <Field
                  name="name"
                  as={Input}
                  type="text"
                  className="w-full p-3 border rounded-lg"
                  placeholder="Your Name"
                />
                {errors.name && touched.name && (
                  <div className="text-red-500 text-sm mt-1">{errors.name}</div>
                )}
              </div>

              <div className="mb-4">
                <Field
                  name="email"
                  as={Input}
                  type="email"
                  className="w-full p-3 border rounded-lg"
                  placeholder="Your Email"
                />
                {errors.email && touched.email && (
                  <div className="text-red-500 text-sm mt-1">
                    {errors.email}
                  </div>
                )}
              </div>

              <div className="mb-4">
                <Field
                  name="contact"
                  as={Input}
                  type="tel"
                  className="w-full p-3 border rounded-lg"
                  placeholder="Your Phone"
                />
                {errors.contact && touched.contact && (
                  <div className="text-red-500 text-sm mt-1">
                    {errors.contact}
                  </div>
                )}
              </div>

              <div className="mb-4">
                <Field
                  name="message"
                  as="textarea"
                  className="w-full p-3 border rounded-lg"
                  placeholder="Your Message"
                  style={{ height: "150px" }}
                />
              </div>

              <Button
                type="submit"
                className="bg-[#364697] text-white py-2 px-6 rounded-lg"
                disabled={isPending}
              >
                {isPending ? "Sending..." : "Send Message"}
              </Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ContactUs;
