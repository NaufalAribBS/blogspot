import React from "react";
import {
  ICblog,
  ICdiscord,
  ICfacebook,
  ICgithub,
  ICinstagram,
  ICwhatsapp,
  ICyoutube,
} from "../../../assets";
import "./footer.scss";

const Icon = ({ img }) => {
  return (
    <div className="icon-wrapper">
      <img className="icon-medsos" src={img} alt="icon" />
    </div>
  );
};

const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div>
          <img className="logo" src={ICblog} alt="logo-blog" />
        </div>
        <div className="social-wrapper">
          <Icon img={ICfacebook} />
          <Icon img={ICinstagram} />
          <Icon img={ICdiscord} />
          <Icon img={ICgithub} />
          <Icon img={ICwhatsapp} />
          <Icon img={ICyoutube} />
        </div>
      </div>
      <div className="copyright">
        <p>Copyright</p>
      </div>
    </div>
  );
};

export default Footer;
