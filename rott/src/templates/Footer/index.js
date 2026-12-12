import React from "react";
import { ContainerFluid, Row, Col } from "e-ui-react";
import './index.css';

const Footer = () =>{
 return (<ContainerFluid className="p-5" style={{ backgroundColor:'#101827' }}>
    <Row>
        <Col md={3}>
            <div><h4 style={{ color:'#ffb8b8' }}><b>{process.env.APP_NAME}</b></h4></div>
            <div style={{ color:'#fff'}}> Verify | Document | Protect</div>
            <div style={{ color:'#888', marginTop:'15px' }}>A digital tenancy verification, rental agreement and dispute-management ecosystem for India.</div>
        </Col>
        <Col md={9}>
            <div className="d-flex">
                <div style={{ width:'25%' }}>
                    <div><h5 className="text-white"><b>PLATFORM</b></h5></div>     
                    <div><span className="kyt-footer-link">Home</span></div>
                    <div><span className="kyt-footer-link">Create Rental Agreement</span></div>
                    <div><span className="kyt-footer-link">Residential Agreement</span></div>
                </div>
                <div style={{ width:'25%' }}>
                    <div><h5 className="text-white"><b>OUR SERVICES</b></h5></div>
                </div>
                <div style={{ width:'25%' }}>
                    <div><h5 className="text-white"><b>LEGAL & COMPLIANCE</b></h5></div>
                    <div><span className="kyt-footer-link">RA Rules & Policies</span></div>
                </div>
                <div style={{ width:'25%' }}>
                    <div><h5 className="text-white"><b>CUSTOMER SUPPORT</b></h5></div>
                </div>
            </div>
        </Col>
        <Col md={3}>
            
        </Col>
        <Col md={3}>
            
        </Col>
        <Col md={3}>
            
        </Col>
    </Row>
 </ContainerFluid>);
};

export default Footer;