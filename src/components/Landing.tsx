import { PropsWithChildren, useEffect, useState } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => {
      setReady(true);
    });
  }, []);

  return (
    <section className={`landing-section ${ready ? "is-ready" : ""}`} id="landing">
      <div className="landing-container">

        {/* HERO TEXT */}
        <div className="landing-intro">
          <h2>Hello! I'm</h2>
          <h1>
            MOHAMMED <br />
            <span>FARHAN</span>
          </h1>
        </div>

        {/* ROLE TEXT */}
        <div className="landing-info">
          <h3>IT Support Specialist &</h3>

          <h2 className="role-primary">
            Project Coordinator
          </h2>

          <h2 className="role-secondary">
            Infrastructure & Networking
          </h2>
        </div>

        {children}
      </div>
    </section>
  );
};

export default Landing;
