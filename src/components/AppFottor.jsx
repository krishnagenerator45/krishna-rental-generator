import React from "react";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Card } from "../assets";

function AppFooter() {
  return (
    <footer className="bg-transparent border-t border-primary text-primary px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left: Company Info */}
        <div className="w-full md:w-1/3 text-center md:text-left text-sm flex flex-col gap-2">
          <h3 className="text-base font-semibold">Krishna Rental Generator</h3>
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <LocationOnIcon fontSize="small" />
            <a
              href="https://maps.app.goo.gl/D35G8tbnLsQHQheD6?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:underline"
            >
              Koliwad, Lajpore, Sachin,
              <br />
              Surat - 394235, Gujarat, India
            </a>
          </div>
        </div>

        {/* Middle: Image Card */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img
            src={Card}
            alt="Company Card"
            className="h-32 w-auto rounded-md shadow-md object-contain"
          />
        </div>

        {/* Right: Team Contacts */}
        <div className="w-full md:w-1/3 flex flex-col items-center gap-2 text-sm">
          <div className="flex flex-col gap-1 text-center">
            <span className="font-medium">Hiteshkumar Patel</span>
            <a
              href="tel:+919879309666"
              className="flex items-center gap-2 hover:text-green-500 transition"
            >
              <PhoneIcon fontSize="small" /> +91 98793 09666
            </a>
          </div>
          <div className="flex flex-col gap-1 mt-2 text-center">
            <span className="font-medium">Deep H Patel</span>
            <a
              href="tel:+918153076229"
              className="flex items-center gap-2 hover:text-green-500 transition"
            >
              <PhoneIcon fontSize="small" /> +91 81530 76229
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-6 text-center text-xs">
        © {new Date().getFullYear()} Krishna Rental Generator. All rights
        reserved.
      </div>
    </footer>
  );
}

export default AppFooter;
