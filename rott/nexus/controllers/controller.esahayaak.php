<?php
// Allow requests from any origin
header("Access-Control-Allow-Origin: *");
require_once './../services/service.esahayak.php';

if(isset($_GET["action"])){
  if($_GET["action"]=='GET_SUPPORTED_STATES'){
    print(getSupportedStates());
  }
}