import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import CalenderInput from "@/src/components/common/CalenderInput";
import Input from "@/src/components/common/input/Input";
import Radio from "@/src/components/common/Radio";
import { Button } from "../common/Button";
import DialogueBox from "../common/DialougeBox";
import { useRouter } from "next/navigation";

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  bookingDate: Date | null;
  // timeSlot: string;
  DOB: Date | null;
  gender: string;
  instructions?: string;
}

// Helper function to format date to YYYY-MM-DD
const formatDate = (date: Date | null): string | null => {
  if (!date) return null;
  return date.toISOString().split("T")[0];
};

// Different validation schemas for visit and booking
const visitValidationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  contact: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
    .required("Phone number is required"),
  bookingDate: Yup.date().nullable().required("Date is required"),
  DOB: Yup.date().nullable().required("Date of birth is required")
});

const bookingValidationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  contact: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
    .required("Phone number is required"),
  bookingDate: Yup.date().nullable().required("Date is required"),
  // timeSlot: Yup.string().required("Time slot is required"),
  DOB: Yup.date().nullable(),
  gender: Yup.string(),
  instructions: Yup.string()
});

export default function ConfirmVisit({
  gender,
  setGender,
  genderOptions,
  title,
  onSubmit,
  isPending,
  showDialogue,
  setShowDialogue,
  venueName
}: {
  gender: string;
  setGender: React.Dispatch<React.SetStateAction<string>>;
  genderOptions: { value: string; label: string }[];
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSubmit?: (values: any) => void;
  isPending?: boolean;
  showDialogue: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setShowDialogue: any;
  venueName: string | undefined;
}) {
  // const timeSlots = [
  //   { value: "09:00-10:00", label: "09:00 AM - 10:00 AM" },
  //   { value: "10:00-11:00", label: "10:00 AM - 11:00 AM" },
  //   { value: "11:00-12:00", label: "11:00 AM - 12:00 PM" },
  //   { value: "12:00-13:00", label: "12:00 PM - 01:00 PM" },
  //   { value: "14:00-15:00", label: "02:00 PM - 03:00 PM" },
  //   { value: "15:00-16:00", label: "03:00 PM - 04:00 PM" },
  //   { value: "16:00-17:00", label: "04:00 PM - 05:00 PM" },
  //   { value: "17:00-18:00", label: "05:00 PM - 06:00 PM" }
  // ];
  const router = useRouter();
  const isVisit = title === "Confirm Visit";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user: any =
    typeof window !== "undefined" ? localStorage.getItem("user") : "";
  const userParse = user ? JSON.parse(user) : "";

  const formik = useFormik<FormValues>({
    initialValues: {
      firstName: userParse?.firstName ?? "",
      lastName: userParse?.lastName ?? "",
      email: userParse?.email ?? "",
      contact:
        userParse?.userContact?.contact.length > 3
          ? userParse?.userContact?.contact?.slice(3)
          : "",
      bookingDate: null,
      // timeSlot: "",
      DOB: userParse?.DOB ?? null,
      gender: userParse?.gender ?? gender,
      instructions: ""
    },
    validationSchema: isVisit ? visitValidationSchema : bookingValidationSchema,
    onSubmit: (values) => {
      if (onSubmit) {
        // Format dates before submitting
        const formattedValues = isVisit
          ? {
              firstName: values.firstName,
              lastName: values.lastName,
              contact: values.contact,
              DOB: formatDate(values.DOB),
              date: formatDate(values.bookingDate)
            }
          : {
              ...values,
              bookingDate: formatDate(values.bookingDate),
              DOB: formatDate(values.DOB)
            };
        onSubmit(formattedValues);
      }
    }
  });

  return (
    <>
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white rounded-lg shadow-sm overflow-hidden border border-[#CCCCCC]"
      >
        <div className="bg-[#E49856] text-white p-3 sm:p-4 flex items-center gap-2">
          <img src="/user.svg" alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="font-inter-semibold text-sm sm:text-base">
            {title}
          </span>
        </div>
        <div className="p-4 sm:p-6 space-y-4">
          <CalenderInput
            label="Select date"
            value={formik.values.bookingDate}
            onChange={(date) => formik.setFieldValue("bookingDate", date)}
            minDate={new Date()}
            name="bookingDate"
            error={
              formik.touched.bookingDate &&
              (formik.errors.bookingDate as string)
            }
          />

          {/* <div className="w-full sm:w-[80%] lg:w-[70%]">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Time Slots
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {timeSlots.map((slot) => (
              <button
                type="button"
                key={slot.value}
                onClick={() => formik.setFieldValue("timeSlot", slot.value)}
                className={`py-2 px-3 text-sm rounded-md border transition-colors duration-200 ${
                  formik.values.timeSlot === slot.value
                    ? "bg-[#E49856] text-white border-[#E49856]"
                    : "bg-white text-gray-700 border-[#DFE4EA] hover:border-[#E49856]"
                }`}
              >
                {slot.label}
              </button>
            ))}
          </div>
          {formik.touched.timeSlot && formik.errors.timeSlot && (
            <p className="text-red-500 text-sm mt-1">
              {formik.errors.timeSlot}
            </p>
          )}
        </div> */}

          <hr className="border-none h-[1px] bg-[repeating-linear-gradient(90deg,#CCCCCC,#CCCCCC_6px,transparent_6px,transparent_12px)]" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full sm:w-[80%] lg:w-[70%]">
            <div>
              <Input
                placeholder="First Name"
                variant="withoutLabel"
                {...formik.getFieldProps("firstName")}
                error={
                  formik.touched.firstName ? formik.errors.firstName : undefined
                }
              />
            </div>
            <div>
              <Input
                placeholder="Last Name"
                variant="withoutLabel"
                {...formik.getFieldProps("lastName")}
                error={
                  formik.touched.lastName ? formik.errors.lastName : undefined
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full sm:w-[80%] lg:w-[70%]">
            {!isVisit && (
              <div>
                <Input
                  placeholder="Your Email"
                  type="email"
                  variant="withoutLabel"
                  {...formik.getFieldProps("email")}
                  error={formik.touched.email ? formik.errors.email : undefined}
                />
              </div>
            )}
            <div className={!isVisit ? "" : "col-span-2"}>
              <Input
                placeholder="Your Phone"
                type="tel"
                variant="withoutLabel"
                maxLength={10}
                {...formik.getFieldProps("contact")}
                error={
                  formik.touched.contact ? formik.errors.contact : undefined
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full sm:w-[80%] lg:w-[70%]">
            <CalenderInput
              label="Select date of Birth"
              value={formik.values.DOB}
              onChange={(date) => formik.setFieldValue("DOB", date)}
              maxDate={new Date()}
              name="DOB"
              error={formik.touched.DOB && (formik.errors.DOB as string)}
            />

            {!isVisit && (
              <div className="border border-[#DFE4EA] p-3 sm:p-4 rounded-md w-full sm:w-[100%] lg:w-[100%]">
                <Radio
                  name="gender"
                  options={genderOptions}
                  selectedValue={formik.values.gender}
                  onChange={(value) => {
                    formik.setFieldValue("gender", value);
                    setGender(value);
                  }}
                />
              </div>
            )}
          </div>

          {title === "Confirm Booking Details" && (
            <div>
              <textarea
                {...formik.getFieldProps("instructions")}
                placeholder="Add any special instructions"
                rows={4}
                className="w-full sm:w-[80%] lg:w-[70%] p-3 sm:p-4 bg-white rounded-lg shadow-sm overflow-hidden border border-[#DFE4EA] text-sm sm:text-base"
              />
            </div>
          )}

          <Button
            variant="primary"
            size="lg"
            className="sm:!w-[70%] w-[100%]"
            fullWidth
            type="submit"
            onClick={() => formik.handleSubmit}
          >
            {isPending ? "Confirming..." : "Confirm"}
          </Button>
        </div>
      </form>
      {showDialogue && (
        <DialogueBox
          label=""
          setIsModelOpen={setShowDialogue}
          className="w-[519px] !px-[30px] !py-[40px]"
        >
          <>
            <div className="my-5">
              Your {isVisit ? "Visit" : "Booking"} for {venueName}
              on{" "}
              <span className="text-[#FF851B]">
                {formatDate(formik.values.bookingDate)}
              </span>{" "}
              has been confirmed with us. Kindly check your email for further
              details
              {!isVisit && " and invoice"}. Thank You
            </div>
            <Button
              variant="primary"
              size="lg"
              className="!w-[202px] text-[16px] rounded-[10.12px]"
              fullWidth
              onClick={() => {
                setShowDialogue(false);
                router.push("/search-result");
              }}
            >
              Done
            </Button>
          </>
        </DialogueBox>
      )}
    </>
  );
}
