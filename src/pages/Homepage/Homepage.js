import React from "react";

const Homepage = () => {
  return (
    <div className="container-fluid padding0">
      <main>
        <div id="focus-top">
          <img className="light2" src="images/robot.png?v=1.0.0" alt="robot" />
          <div className="container">
            <div className="row">
              <div className="col-12 col-sm-9 col-md-8 col-xl-7">
                <h1 className="animate a_01">
                  <span className="animate a_02">UltraX</span> is Decentralized
                  Perpetual <span className="animate a_03">Exchange</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Homepage;
