// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script} from "forge-std/Script.sol";
import {Stake} from "../src/Stake.sol";

contract CounterScript is Script {
    Stake public stake;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        stake = new Stake();

        vm.stopBroadcast();
    }
}
