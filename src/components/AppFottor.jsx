import React from "react";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Card } from "../assets";
import InstagramIcon from "@mui/icons-material/Instagram";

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
          <div className="w-full h-[200px] rounded overflow-hidden">
            <iframe
              title="Krishna Generator Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.2870138748067!2d72.8960122!3d21.061195899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be05700686dadcf%3A0xef25e65a7c25de44!2sKrishna%20Generator!5e0!3m2!1sen!2sin!4v1758713996593!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Middle: Image Card */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img
            src={Card}
            alt="Company Card"
            className="h-56 w-auto rounded-md shadow-md object-contain"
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

          {/* 👉 Instagram Link */}
          <div className="mt-3">
            <a
              href="https://www.instagram.com/krishna_generator?igsh=aTV5aGc3YmdoMG1n"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-pink-600 transition"
            >
              <InstagramIcon fontSize="small" /> Follow us on Instagram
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
