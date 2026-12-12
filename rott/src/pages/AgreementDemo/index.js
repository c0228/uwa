import React, { useState, useEffect } from "react";
import { Select, UrlAsyncFetch, ContainerFluid, Row, Col } from "e-ui-react";
import Parameters from "./components/parameters/index.js";

const SUPPORTED_STATES_URL = 'http://localhost/projects/uwa/rott/nexus/controllers/controller.esahayaak.php?action=GET_SUPPORTED_STATES';

const AgreementDemo = () =>{
 const [statesData, setStatesData] = useState([]);
 const [selectedState, setSelectedState] = useState({ name:'', code:'' });
 const [options, setOptions] = useState([]);
 useEffect(()=>{
    
 },[]);
 useEffect(()=>{
    UrlAsyncFetch(SUPPORTED_STATES_URL,'GET').then((response)=>{
        const supportedStates =  response?.data?.data;
        setStatesData( supportedStates );
        setOptions(supportedStates?.map((s,i)=>{
            return { id:s?.code, label:s?.name, value:s?.code };
        }));
    });
 },[]);
 return (<>
    <ContainerFluid>
        <Row>
            <Col md={4}>
            {/** */}
                <Select label="Supported States" placeholder="Select State" options={options}
                    onChange={(event) => {
                        let value = event.target.value;
                        const selectedOption = options.find(option => option.value === value);
                        setSelectedState({ name:'', code:'' });
                    }} />
            {/** */}
            </Col>
            <Col md={8}>
                <Parameters />
            </Col>
        </Row>
    </ContainerFluid>
 </>);
};

export default AgreementDemo;