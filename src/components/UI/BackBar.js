import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BsArrowLeft } from "react-icons/bs";
import "../../css/backBar.css";

/** Back button that stays on screen while the page scrolls. `to` is used when there is no history. */
const BackBar = ({ to, label, title }) => {
  const navigate = useNavigate();
  const { key } = useLocation();

  // "default" means this is the first page of the visit, so -1 would leave the site
  const goBack = () => (key === "default" ? navigate(to) : navigate(-1));

  return (
    <div className="back-bar">
      <button type="button" className="pf-btn" onClick={goBack}>
        <BsArrowLeft size={18} aria-hidden="true" /> {label}
      </button>
      {title && <span className="back-bar-title">{title}</span>}
    </div>
  );
};

export default BackBar;
