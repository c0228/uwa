
<?php

header('Content-Type: application/json; charset=utf-8');
require_once './../core/app.esahayak.api.php';

$API_KEY = "sk_test_11342cb8840943afdcb23d6a009fede2506eedbb2636d43e";
$BASE_URL = "https://esahayak.io/api/v1";

/************************************************************************************/
function getSupportedStates(){ // 1. List of Supported States
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/states','GET');
 return json_encode($response);
};

function getLiveAvailableStates(){ // 1. List of Live Available States
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/states/availability','GET');
 return json_encode($response);
};

function getStateConfiguration($stateCode){ // 1. List of State Configuration
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/states/'.$stateCode,'GET');
 return json_encode($response);
};

function getStateArticleCode($stateCode){ // 1. List of State Configuration
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/states/'.$stateCode.'/articles','GET');
 return json_encode($response);
};

function getStateDistricts($stateCode){ // (StateCode: PB)
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/states/'.$stateCode.'/districts','GET');
 return json_encode($response);
}

function getSubRegistrarOfficesOfDistricts($stateCode, $districtCode){ // (StateCode: PB)
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/states/'.$stateCode.'/districts/'.$districtCode.'/sros','GET');
 return json_encode($response);
}

function getStampCombinationRequirements($stateCode){
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/states/'.$stateCode.'/requirements','GET');
 return json_encode($response);
}


/**************************************************************************************/
function getListOfStampOrders(){ // 1. List of Stamp Orders
 $api = new ESahayakAPI($GLOBALS['BASE_URL'], $GLOBALS['API_KEY']);
 $response = $api->request('/stamp-orders','GET');
 return json_encode($response);
};



// Example 1: GET request
//print_r(getStampCombinationRequirements('MH'));
// print_r(getStateDistricts('PB'));
// print_r(getSubRegistrarOfficesOfDistricts('PB', 'PB-AS'));

// 2. Create a stamp order (Commits an order of stamps for ONE state)​


/*
// Example 2: POST request
$request = [
    'name' => 'Test Owner',
    'mobile' => '9999999999',
    'state' => 'Telangana'
];

$response = $api->request(
    '/api/endpoint',
    'POST',
    $request
);

print_r($response);



// Example 3: Custom headers
$response = $api->request(
    '/api/endpoint',
    'POST',
    $request,
    [
        'X-Client-ID: YOUR_CLIENT_ID',
        'X-Client-Secret: YOUR_CLIENT_SECRET'
    ]
);

print_r($response);
*/