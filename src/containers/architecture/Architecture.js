import React, {useContext} from "react";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import "./Architecture.scss";

const layers = [
  {
    number: "01",
    title: "APIs",
    detail: "REST · GraphQL",
    tools: "Java · Spring Boot · Node.js"
  },
  {
    number: "02",
    title: "Services",
    detail: "Microservices · Distributed systems",
    tools: "Testing · Integration"
  },
  {
    number: "03",
    title: "Data & messaging",
    detail: "Kafka · PostgreSQL · MongoDB",
    tools: "Redis · Flyway"
  },
  {
    number: "04",
    title: "Cloud & operations",
    detail: "AWS · Docker · Kubernetes",
    tools: "Terraform · CloudWatch · CI/CD"
  }
];

export default function Architecture() {
  const {isDark} = useContext(StyleContext);
  return (
    <Fade bottom duration={900} distance="16px">
      <section
        className={`main architecture-section${isDark ? " dark-mode" : ""}`}
        id="architecture"
        aria-labelledby="architecture-heading"
      >
        <h2 className="architecture-heading" id="architecture-heading">
          Backend delivery
        </h2>
        <p className="subTitle architecture-subtitle">
          A snapshot of the tools and layers I work with, from API design to
          production support.
        </p>
        <div className="architecture-grid">
          {layers.map(layer => (
            <article className="architecture-step" key={layer.number}>
              <span className="architecture-number">{layer.number}</span>
              <h3>{layer.title}</h3>
              <p>{layer.detail}</p>
              <span className="architecture-tools">{layer.tools}</span>
            </article>
          ))}
        </div>
      </section>
    </Fade>
  );
}
