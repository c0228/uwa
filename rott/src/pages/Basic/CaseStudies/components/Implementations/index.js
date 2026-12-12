import React from "react";

const Implementations = () =>{
 const data = [{
      bgColor: "#fffce9",
      tag: "Residential Rental",
      title: "Apartment Owner Avoided Rental Fraud",
      desc: (<>A landlord in Hyderabad was about to rent out a 2BHK apartment.
              {process.env.APP_SHORTER_NAME} verification revealed identity mismatch and previous rent default indicators.</>),
      list:["Aadhaar-based identity verification",
          "DOB cross-check & risk scoring",
          "Tenant history indicators"],
      result: "Rental fraud prevented before agreement execution."
    },{
      bgColor: "#fffce9",
      tag: "Commercial Lease",
      title: "Property Manager Reduced Legal Disputes",
      desc: (<>A commercial building owner faced frequent disputes due to undocumented tenants.
              {process.env.APP_SHORTER_NAME} ensured verification before onboarding.</>),
      list:[(<>{process.env.APP_SHORTER_NAME} verification before lease</>),
        "Consent & OTP proof captured", 
        "Digital agreement records"
      ],
      result: (<>Zero disputes reported after {process.env.APP_SHORTER_NAME} adoption.</>)
    },{
      bgColor: "#fffce9",
      tag: "Uneducated Tenants",
      title: "Digital Consent Without Literacy Barriers",
      desc: (<>{process.env.APP_SHORTER_NAME} enabled landlords to onboard tenants who could not read or write,
              while maintaining legal consent.</>),
      list:["OTP-based consent verification", 
        "Timestamped audit logs",
        "Section 65B compliant records"
      ],
      result: "Legally valid onboarding without physical paperwork."  
    },{
      bgColor: "#fffce9",
      tag: "PG & Hostels",
      title: "Bulk Tenant Verification at Scale",
      desc: (<>A PG operator onboarding 200+ tenants monthly automated verification using {process.env.APP_SHORTER_NAME}.</>),
      list:["Instant tenant screening", 
        "Risk categorization (Low/Medium/High)",
        "Centralized tenant dashboard"
      ],
      result: "80% reduction in onboarding time."  
    }];
 return (<section className="py-5" style={{ backgroundColor:'#fbf7f7' }}>
    <div className="container">
    <div className="row g-4">
    {data?.map((d,i)=>{
      return (<div key={i} className="col-md-6">
        <div className="card h-100 shadow-sm" style={{ backgroundColor: d?.bgColor }}>
          <div className="card-body">
            <span className="badge bg-dark mb-2">{d?.tag}</span>
            <h5 className="card-title text-dark mt-2"><b>{d?.title}</b></h5>
            <p className="card-text text-secondary">{d?.desc}</p>
            <ul className="list-group list-group-flush mb-3">
              {d?.list?.map((l,i)=>{
                return (<li key={i} className="list-group-item border-bottom-dark" style={{ backgroundColor: d?.bgColor }} >✔ {l}</li>);
              })}
            </ul>
            <p className="fw-semibold text-dark">
              Result - {d?.result}
            </p>
          </div>
        </div>
      </div>);
    })}
    </div>
    </div>
  </section>);
};

export default Implementations;