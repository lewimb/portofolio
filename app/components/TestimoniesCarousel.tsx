import { testimonies } from "../dummies/dummyDatas";
import { useState } from "react";

export default function () {
  return (
    <div className="bg-TrBlack px-22.5 py-12.5 flex gap-12.5">
      <img src="/left_arrow.svg" alt="left_arrow" />
      <img className="min-w-96 h-70 bg-white rounded-xl" src="" alt="" />
      <div className="flex flex-col justify-center text-start gap-5 relative">
        <p className="text-body-6 text-SrGrey">
          SamCreative has been the best designer I have ever worked with. The UI
          designs he created are top-notch and the design system he integrated
          allows for straight forward fixes throughout every area of the app.
          I'm looking forward to partner up with him on upcoming projects.{" "}
        </p>
        <h4 className="text-header-4 text-PrLavender">Lewi Meyvianus Borosi</h4>
        <p>Project Manager</p>

        <div className="flex justify-end gap-3.75 w-full">
          {testimonies.map((_, idx) => (
            <div
              className="bg-SrGrey bottom-0 right-0 w-15 h-2.5 rounded-full"
              key={idx}
            />
          ))}
        </div>
      </div>
      <img src="/right_arrow.svg" alt="" />
    </div>
  );
}
