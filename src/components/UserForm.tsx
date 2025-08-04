"use client";
import React, { useState } from 'react';
import InputField from "./InputField"
import { FaDownload } from 'react-icons/fa6';
import MailIcon from "@assets/mail.svg";
import PhoneCall from "@assets/phone-call.svg";
import Position from "@assets/position.svg";
import Description from "@assets/Description.svg";
import ChevronLeft from "@assets/chevron-left.svg";
import User from "@assets/user.svg";
import View from "@assets/view.svg";
import { z } from "zod";
import toast, { Toaster } from "react-hot-toast";

const userSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^\d+$/, "Phone number must contain only digits"),
  position: z.string().optional(),
  description: z.string().optional(),
});

const UserForm = () => {
  const [preview, setPreview] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [position, setPosition] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  function handlePreview() {
    setPreview(true);
  }

  async function handleDownload() {
    const result = userSchema.safeParse({ name, email, phone, position, description });

    if (!result.success) {
      result.error.issues.forEach((issue) => toast.error(issue.message));
      return;
    }
    const html2pdf = (await import("html2pdf.js")).default;

    const content = `
    <div style="
      max-width: 600px;
      margin: 60px auto;
      padding: 40px;
      font-family: 'Times New Roman', serif;
      background: white;
      border: 1px solid #ccc;
      border-radius: 6px;
      color: #333;
      line-height: 1.6;
      font-size: 16px;
    ">
      <h2 style="
        text-align: center;
        margin-bottom: 30px;
        font-size: 20px;
        text-transform: uppercase;
        letter-spacing: 1px;
      ">User Information</h2>

      <div style="display: flex; margin-bottom: 12px;">
        <p style="font-weight: bold; min-width: 140px;">Name:</p>
        <p>${name || '_________'}</p>
      </div>

      <div style="display: flex; margin-bottom: 12px;">
        <p style="font-weight: bold; min-width: 140px;">Email:</p>
        <p>${email || '_________'}</p>
      </div>

      <div style="display: flex; margin-bottom: 12px;">
        <p style="font-weight: bold; min-width: 140px;">Phone Number:</p>
        <p>${phone || '_________'}</p>
      </div>

      <div style="display: flex; margin-bottom: 12px;">
        <p style="font-weight: bold; min-width: 140px;">Position:</p>
        <p>${position || '_________'}</p>
      </div>

      <div style="display: flex; align-items: start;">
        <p style="font-weight: bold; min-width: 140px;">Description:</p>
        <p style="max-width: 400px; text-align: justify;">${description || '_________'}</p>
      </div>
    </div>
  `;

    const container = document.createElement("div");
    container.innerHTML = content;
    document.body.appendChild(container);

    await html2pdf().set({
      margin: 1,
      filename: 'user_info.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    }).from(container).save();

    document.body.removeChild(container);
  }


  return (
    <div>
      <Toaster position="top-right" />
      {preview === true ? (
        <div className="sm:w-sm md:w-md lg:w-lg xl:w-xl bg-gray-100 shadow-md p-6 flex flex-col gap-6 rounded-xl border border-gray-200">
          <div>
            <ChevronLeft className="cursor-pointer w-7" onClick={() => setPreview(false)} />
            <h2 className="text-xl text-center font-bold">PDF Preview</h2>
            <div style={{ width: '1rem' }}></div>
          </div>
          <div id="element-to-print" className="flex flex-col gap-4 p-4 shadow-2xl bg-white border border-gray-800 text-[15px]">
            <div className="flex">
              <p className="font-semibold min-w-[130px]">Name:</p>
              <p className="text-gray-700">{name || '_________'}</p>
            </div>

            <div className="flex">
              <p className="font-semibold min-w-[130px]">Email:</p>
              <p className="text-gray-700">{email || '_________'}</p>
            </div>

            <div className="flex">
              <p className="font-semibold min-w-[130px]">Phone Number:</p>
              <p className="text-gray-700">{phone || '_________'}</p>
            </div>

            <div className="flex">
              <p className="font-semibold min-w-[130px]">Position:</p>
              <p className="text-gray-700">{position || '_________'}</p>
            </div>

            <div className="flex">
              <p className="font-semibold min-w-[130px]">Description:</p>
              <p className="text-gray-700 text-justify max-w-[480px]">
                {description || '_________'}
              </p>
            </div>
          </div>

          <button
            onClick={handleDownload}
            className='w-[50%] max-w-xs px-4 py-2 rounded flex gap-3 text-white justify-center cursor-pointer bg-green-800 hover:bg-green-600 self-center'
          >
            <FaDownload />
            Download PDF
          </button>
        </div>) : (<div>
          <div className="sm:w-sm md:w-md lg:w-lg xl:w-xl mt-10 p-6 bg-white rounded-xl shadow-md"
            id="invoice"
          >
            <h1 className="font-bold m-5 text-center text-3xl">Add your details</h1>
            <InputField
              icon={<User />}
              label="Name"
              placeholder="e.g. John Doe"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <InputField
              icon={<MailIcon />}
              label="Email"
              placeholder="e.g. Johndoe@gmail.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              icon={<PhoneCall />}
              label="Phone Number"
              placeholder="e.g. (220) 222 -20002"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <InputField
              icon={<Position />}
              label="Position"
              placeholder="e.g. Junior Front end Developer"
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />
            <InputField
              icon={<Description />}
              label="Description"
              placeholder="e.g. Work experiences"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className='flex justify-between gap-4 p-10'>
            <button onClick={handlePreview} type="button" className='w-[40%] px-4 py-2 flex justify-center items-center gap-5 rounded bg-green-800 hover:bg-green-600 cursor-pointer text-white'>
              <View />
              <p>View PDF</p>
            </button>
            <button
              onClick={handleDownload}
              className="w-[40%] px-4 py-2 rounded flex gap-3 text-white justify-center items-center cursor-pointer bg-green-800 hover:bg-green-600"
            >
              <FaDownload />
              <p>Download PDF</p>
            </button>
          </div>
        </div>)}
    </div>

  );
};

export default UserForm