// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script} from "forge-std/Script.sol";
import {nyxStake} from "../src/nyxStake.sol";
import {nyxETH} from "../src/nyxETH.sol";
import {InyxETH} from "../src/InyxETH.sol";

contract CounterScript is Script {
    nyxStake public stake;
    nyxETH public token;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        // Deploy nyxETH first with address(0) as placeholder
        token = new nyxETH(address(0));
        
        // Deploy nyxStake with the token
        InyxETH tokenInterface = InyxETH(address(token));
        stake = new nyxStake(tokenInterface);

        vm.stopBroadcast();
    }
}
