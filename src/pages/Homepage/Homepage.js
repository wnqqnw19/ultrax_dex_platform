import React from "react";

const Homepage = () => {
  return (
    <div className="container-fluid padding0">
      <main>
        <div id="focus-top">
          <img className="light2" src="./images/robot.png" alt="robot" />
          <div className="container">
            <div className="row">
              <div className="col-12 col-sm-9 col-md-8 col-xl-7">
                <h1 className="animate a_01">
                  <span className="animate a_02">UltraX</span> is Decentralized
                  Perpetual <span className="animate a_03">Exchange</span>
                </h1>
                <p className="animate a_04">
                  Trade BTC, ETH, FTM, OP and other top cryptocurrencies with up
                  to 100x leverage directly from your wallet.
                </p>
                <div className="group-btn animate a_05">
                  <span className="btn-a btn-blue">START TRADING</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Homepage;
