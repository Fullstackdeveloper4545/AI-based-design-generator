import React from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

interface ClientInfo {
  userId?: string;
  projectId: string;
  billingType: "Individual" | "Company";
  companyLegalName?: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  emailAddress: string;
}

interface BillingDetailsProps {
  clientInfo: ClientInfo;
  setClientInfo: React.Dispatch<React.SetStateAction<ClientInfo>>;
}

const BillingDetails: React.FC<BillingDetailsProps> = ({
  clientInfo,
  setClientInfo,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setClientInfo((prev) => ({ ...prev, [name]: value }));
    console.log(setClientInfo);
  };

  return (
    <div
      className="mx-auto bg-white p-8 rounded-lg overflow-y-auto"
      style={{ borderColor: "#f5f5f5" }}
    >
      <h1 className="text-[#1D4ED8] font-inter text-[32px] font-normal leading-[38.73px] text-center decoration-from-font decoration-skip-ink-none mb-[16px]">
        {" "}
        Information To Schedule The Consultation
      </h1>
      <p className="text-[#848484] mb-8 text-center max-w-[700px] mx-auto">
        Do you want to be referred as an individual or as a company (including
        LLC, partnership firm, or legal entity)?
      </p>

      <div className="flex gap-4 mb-4 justify-center max-w-[500px] mx-auto bg-[#F1F2F6] rounded-md p-2">
        <button
          onClick={() =>
            setClientInfo((prev) => ({ ...prev, billingType: "Individual" }))
          }
          className={`w-full h-[44px] rounded-md font-medium text-sm flex items-center justify-center gap-2 transition ${
            clientInfo.billingType === "Individual"
              ? "bg-[#fff] text-black border-[#D2D2D2]-1 "
              : "bg-[#F1F2F6] text-black "
          }`}
        >
          {/* <span
            className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
              clientInfo.billingType === "Individual"
                ? "bg-[#384696] border-white"
                : "border-black"
            }`}
          >
            {clientInfo.billingType === "Individual" && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </span> */}
          Individual
        </button>

        <button
          onClick={() =>
            setClientInfo((prev) => ({ ...prev, billingType: "Company" }))
          }
          className={`w-full h-[44px] rounded-md font-medium text-sm flex items-center justify-center gap-2 transition ${
            clientInfo.billingType === "Company"
              ? "bg-[#fff] text-black"
              : "bg-[#F1F2F6] text-black"
          }`}
        >
          {/* <span
            className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
              clientInfo.billingType === "Company"
                ? "bg-[#384696] border-white"
                : "border-black"
            }`}
          >
            {clientInfo.billingType === "Company" && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </span> */}
          Company
        </button>
      </div>

      <form className="grid grid-cols-2 gap-6 overflow-y-auto max-w-[800px] mx-auto border-solid border-[#F5F5F5] border-[3px] p-6 mt-16">
        {clientInfo.billingType === "Company" && (
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Legal Name
            </label>
            <input
              type="text"
              name="companyLegalName"
              value={clientInfo.companyLegalName || ""}
              onChange={handleChange}
              placeholder="Company name as registered to the relevant tax authorities (Abc Pvt. Ltd., Abc LLC, etc.)"
              className="text-black w-full px-4 py-3 border rounded-lg text-sm border-gray-300 focus:ring focus:ring-blue-100 focus:outline-none"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name
          </label>
          <input
            type="text"
            name="firstName"
            value={clientInfo.firstName}
            onChange={handleChange}
            placeholder="Alex"
            className="text-black w-full px-4 py-3 border rounded-lg text-sm border-gray-300 focus:ring focus:ring-blue-100 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name
          </label>
          <input
            type="text"
            name="lastName"
            value={clientInfo.lastName}
            onChange={handleChange}
            placeholder="Potter"
            className=" text-black w-full px-4 py-3 border rounded-lg text-sm border-gray-300 focus:ring focus:ring-blue-100 focus:outline-none"
          />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <PhoneInput
            country={"us"}
            value={clientInfo.phoneNumber}
            onChange={(phone) =>
              setClientInfo((prev) => ({ ...prev, phoneNumber: phone }))
            }
            inputStyle={{
              width: "100%",
              height: "45px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              color: "black",
            }}
            dropdownStyle={{
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              color: "black",
            }}
          />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="emailAddress"
            value={clientInfo.emailAddress}
            onChange={handleChange}
            placeholder="alex228@mail.com"
            className="text-black w-full px-4 py-3 border rounded-lg text-sm border-gray-300 focus:ring focus:ring-blue-100 focus:outline-none"
          />
        </div>
      </form>
    </div>
  );
};

export default BillingDetails;
