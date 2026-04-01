/* eslint-disable no-unused-vars */
import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.buj_logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi vero
            odio qui vitae quae! Sequi neque similique dicta culpa maiores!
          </p>
          <div className="footer-socials-icons">
            <img src={assets.facebook} alt="facebook" />
            <img src={assets.twitter} alt="twitter" />
            <img src={assets.insta2} alt="insta2" />
          </div>
        </div>

        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home </li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+2347085904257 </li>
            <li>Contact@centino.com</li>
         
          </ul>
        </div>
          </div>
          <hr />
          <p className="footer-copyright">Copyright 2024 &Tomato.com All Right Reserved</p>
    </div>
  );
};

export default Footer;
