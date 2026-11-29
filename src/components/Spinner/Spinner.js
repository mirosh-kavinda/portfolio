import React from "react";
import { LogoPaths } from "../Logo";
import "../../css/spinner.css";

const Spinner = () => {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <svg className="loader-logo" viewBox="0 0 480 480" aria-hidden="true">
        <circle className="loader-track" cx="240" cy="240" r="172" />
        <circle
          className="loader-arc"
          cx="240"
          cy="240"
          r="172"
          pathLength="100"
        />
        <circle
          className="loader-arc loader-arc-inner"
          cx="240"
          cy="240"
          r="150"
          pathLength="100"
        />
        <g className="loader-mark" transform="translate(138.3 172.8) scale(2.1)">
          <LogoPaths />
        </g>
      </svg>
    </div>
  );
};

export default Spinner;
