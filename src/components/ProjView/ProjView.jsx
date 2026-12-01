import { Navigate, useLocation } from "react-router-dom";
import React, { useState, useEffect } from "react";
import Markdown from "markdown-to-jsx";
import { Link } from "react-router-dom";
import BackBar from "../UI/BackBar";
import ArtifactDetails from "./ArtifactDetails";


function importAll(r) {
  return r.keys().map(r);
}

const ProjDetails = ({ project }) => {
  const { projId, projName, projCat,projectLink } = project;
  let images;


  const [post, setPost] = useState("");
  useEffect(() => {
    const file_name = `${projName}/main/ReadMe.md`;
  
    // YOUR GITHUB RAW URL
    const githubURL = `https://raw.githubusercontent.com/mirosh-kavinda/${file_name}`;
  
    fetch(githubURL)
      .then((res) => res.text())
      .then((text) => setPost(text))
      .catch((err) => console.log("Error fetching MD:", err));
  }, [projName]);
  

  // image sorting to import all for casestudies
  switch (projId) {
    case "1":
      images = importAll(
        require.context("../../images/projects/1/", true, /\.(PNG|jpe?g|png)$/)
      );
      break;
    case "2":
      images = importAll(
        require.context("../../images/projects/3/", true, /\.(PNG|jpe?g|png)$/)
      );
      break;
    case "3":
      images = importAll(
        require.context("../../images/projects/2/", true, /\.(PNG|jpe?g|png)$/)
      );
      break;
    default:
      break;
  }

  return (
    <>
      <div className="container mt-5 pt-4 ">
        <BackBar to="/projects" label="Back to Works" title={projName} />
       
        <div className=" mt-5 mb-5"> </div>
        {projCat === "casestudy" &&
          images.map((image) => {
            return (
              <img
                className=" img-fluid  mb-1 "
                src={image}
                width="100%"
                alt="Responsive "
              />
            );
          })}
{projCat === "casestudy" && (
  <div className="fab">
    <Link to={projectLink} className="btn surface theme-text border solid 1px">
      View Design File
    </Link>
  </div>
)}

        {projCat === "dev" && <Markdown>{post}</Markdown>}
        {projCat === "blog1" && <Markdown>{post}</Markdown>}
      </div>
    </>
  );
};

// The project arrives as router state, so a directly opened URL has nothing to show
const ProjView = () => {
  const { state } = useLocation();
  if (state?.details) return <ArtifactDetails project={state} />;
  return state ? <ProjDetails project={state} /> : <Navigate to="/projects" replace />;
};

export default ProjView;
