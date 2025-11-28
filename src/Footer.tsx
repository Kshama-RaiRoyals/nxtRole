import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faSquareLinkedin, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 p-8 md:p-12">
      <div className="max-w-f mx-auto">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* Logo */}
          <div className="md:col-span-1">
            <div className="font-bold text-gray-800 text-[clamp(22px,2.8vw,56px)] leading-tight">
              nxtRole.<span className="text-orange-500">AI</span>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-3 gap-8 md:col-span-3">

            {/* Company */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-[clamp(16px,1.6vw,32px)]">
                Company
              </h4>
              <ul className="space-y-3 text-[clamp(14px,1.2vw,26px)]">
                <li>
                    <a href="/about" className="text-gray-600 hover:text-orange-500 transition-colors duration-150">About</a>
                </li>
                <li>
                    <a href="/features" className="text-gray-600 hover:text-orange-500 transition-colors duration-150">Features</a>
                </li>
                <li>
                    <a href="/testimonials" className="text-gray-600 hover:text-orange-500 transition-colors duration-150">Testimonials</a>
                </li>
                <li>
                    <a href="/how-it-works" className="text-gray-600 hover:text-orange-500 transition-colors duration-150">How it works</a>
                </li>
              </ul>

            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-[clamp(16px,1.6vw,32px)]">
                Legal
              </h4>
              <ul className="space-y-3 text-[clamp(14px,1.2vw,26px)]">
                {['Privacy policy', 'Terms of service', 'Site map'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 hover:text-orange-500 transition-colors duration-150">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-[clamp(16px,1.6vw,32px)]">
                Support
              </h4>
              <ul className="space-y-3 text-[clamp(14px,1.2vw,26px)]">
                <li>
                  <a href="#" className="text-gray-500 hover:text-orange-500 transition-colors duration-150">
                    Help center
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom */}
        <div className="flex justify-between items-center pt-8 border-t border-gray-100">
          <div className="flex space-x-4">
            <span className="text-gray-400">
              <FontAwesomeIcon icon={faInstagram} />
            </span>
            <span className="text-gray-400">
              <FontAwesomeIcon icon={faYoutube} />
            </span>
            <span className="text-gray-400">
              <FontAwesomeIcon icon={faXTwitter} />
            </span>
            <span className="text-gray-400">
              <FontAwesomeIcon icon={faSquareLinkedin} />
            </span>
            <span className="text-gray-400">
              <FontAwesomeIcon icon={faFacebookF} />
            </span>
          </div>
          <p className="text-gray-500 text-[clamp(12px,0.9vw,20px)]">
            © 2025 nxtRole.AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
