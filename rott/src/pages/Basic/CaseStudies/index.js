import React from "react";
import Header from '@Templates/Header/index.js';
import { HeaderMenu } from '@Config/HeaderMenu.js';
import Welcome from "./components/Welcome/index.js";
import Listing from "./components/Listing/index.js";
import Implementations from "./components/Implementations/index.js";
import './index.css';

const CaseStudies = () =>{
 return (<div>
   <Header menulinks={HeaderMenu} activeId="CaseStudies" />
   <Welcome />
   <Listing />
   <Implementations />

<section className="py-5 bg-white">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">{process.env.APP_SHORTER_NAME} Platform Impact</h2>
    <div className="row g-4">
      <div className="col-md-3">
        <div className="metric text-primary">95%</div>
        <p>Identity Match Accuracy</p>
      </div>
      <div className="col-md-3">
        <div className="metric text-success">80%</div>
        <p>Faster Tenant Onboarding</p>
      </div>
      <div className="col-md-3">
        <div className="metric text-info">60%</div>
        <p>Dispute Reduction</p>
      </div>
      <div className="col-md-3">
        <div className="metric text-danger">0</div>
        <p>Data Stored (Hashed Only)</p>
      </div>
    </div>
  </div>
</section>

<section className="py-5 bg-dark text-white text-center">
  <div className="container">
    <h2 className="fw-bold">Want Similar Results?</h2>
    <p className="lead mt-3">
      Verify tenants instantly before renting.  
      No paperwork. No storage of sensitive data.
    </p>
    <a href="#" className="btn btn-primary btn-lg mt-3">
      Start {process.env.APP_SHORTER_NAME} Verification
    </a>
  </div>
</section>


 </div>);
};

export default CaseStudies;