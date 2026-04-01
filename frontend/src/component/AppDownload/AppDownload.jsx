/* eslint-disable no-unused-vars */
import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/assets';
const AppDownload = () => {
  return (
    <div className="app-download" id="app-download">
      <p>
        For Better Experience Download <br /> Tomato App
      </p>
          <div className="app-download-platforms">
              <img src={assets.circle1} alt="playstore" /><img src={assets.insta2} alt="applestore" />
          </div>
          
    </div>
  );
}

export default AppDownload
