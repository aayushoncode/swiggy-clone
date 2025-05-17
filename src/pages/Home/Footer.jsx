import React from 'react';
import './App.css';
import a from '/logo/icon-AppStore.avif';
import b from '/logo/icon-GooglePlay.avif';

const Footer = () => {
  return (
    <div className="h-fit footer">
      <div className="  h-fit w-full gap-10 justify-center mt-15 pt-15 flex">
        <div>
          <img
            src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg"
            alt=""
            class="h-13"
          />
          <p className="pt-2">© 2025 Swiggy Limited</p>
        </div>

        <ul className="gap-4 f flex flex-col">
          <li class="bold">Company</li>
          <li>About Us</li>
          <li>
            Swiggy <span className="block"> Corporate</span>
          </li>
          <li>Careers</li>
          <li>Team</li>
          <li>Swiggy One</li>
          <li>
            Swiggy <span className="block">Instamart</span>
          </li>
          <li>
            Swiggy <span className="block"> Dineout</span>
          </li>
          <li>Swiggy Genie</li>
          <li>Minis</li>
        </ul>

        <ul className="gap-4 f flex flex-col">
          <li class="bold">Contact us</li>
          <li>
            Help & <span className="block">Support</span>
          </li>
          <li>Partner with us</li>
          <li>
            Ride with <span className="block">us</span>
          </li>
          <br />
          <br />
          <br />
          <br />
          <li className="bold">Legal</li>
          <li>
            Terms & <span className="block">Conditions</span>
          </li>
          <li>Privacy Policy</li>
        </ul>

        <ul className="gap-4 f flex flex-col">
          <li class="bold">Available in:</li>
          <li>bangalore</li>
          <li>gurgaon</li>
          <li>hyderabad</li>
          <li>delhi</li>
          <li>mumbai</li>
          <li>pune</li>
        </ul>
        <ul className="gap-4 flex f flex-col">
          <li class="bold">Life at Swiggy</li>
          <li>Explore with Swiggy</li>
          <li>Swiggy News</li>
          <li>Snackables</li>
          <br />
          <br />
          <br />
          <br />
          <li className="bold">Social Links</li>
          <div className="flex gap-3">
            <img
              src="https://media-assets.swiggy.com/portal/testing/seo-home/Linkedin.svg"
              alt=""
            />
            <img
              src="	https://media-assets.swiggy.com/portal/testing/seo-home/icon-instagram.svg"
              alt=""
            />
            <img
              src="	https://media-assets.swiggy.com/portal/testing/seo-home/icon-facebook.svg"
              alt=""
            />
            <img
              src="	https://media-assets.swiggy.com/portal/testing/seo-home/icon-pinterest.svg
"
              alt=""
            />
            <img
              src="	https://media-assets.swiggy.com/portal/testing/seo-home/Twitter.svg"
              alt=""
            />
          </div>
        </ul>
      </div>

      <hr className="custom-hr " />

      <div className="flex gap-8 justify-center pt-4 pb-8">
        <h1 className="pt-4 text-2xl text-gray-800 font-bold">
          For better experience, download the Swiggy app now
        </h1>
        <img
          src={a}
          alt=""
          className="h-15 transform transition-transform duration-500 hover:scale-110"
        />
        <img
          src={b}
          alt=""
          className="h-15 transform transition-transform duration-500 hover:scale-110"
        />
      </div>
    </div>
  );
};

export default Footer;
