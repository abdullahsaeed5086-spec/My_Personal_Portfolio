import React from "react";
import experience from "./Data/experience.json";

const Experience = () => {
  return (
    <div className="container ex" id="experience">
<h1 className="my-5" style={{ textAlign: "left" }}>EXPERIENCE</h1>
      {experience.map((data) => (
        <div
          key={data.id}
          className="ex-items my-5"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          {/* Left Side: Image */}
          <div className="ex-img">
            <img src={data.imageSrc} alt={data.role} />
          </div>

          {/* Right Side: Title and Details */}
          <div className="ex-content">
            <h2>{data.role}</h2>
            <h4 className="my-2">
              <span style={{ color: "yellowgreen" }}>
                {data.startDate} - {data.endDate}
              </span>{" "}
              <span style={{ color: "yellow", marginLeft: "10px" }}>{data.location}</span>
            </h4>
            
            <ul className="exp-details">
              {data.experiences.map((exp, index) => (
                <li key={index} style={{ color: "yellow" }}>
                  {exp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Experience;