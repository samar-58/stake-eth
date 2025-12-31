// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script, console} from "forge-std/Script.sol";
import {nyxStake} from "../src/nyxStake.sol";
import {nyxETH} from "../src/nyxETH.sol";
import {InyxETH} from "../src/nyxStake.sol";

contract CounterScript is Script {
    nyxStake public stake;
    nyxETH public token;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        // Compute the address of nyxStake before deploying
        address stakeAddress = vm.computeCreateAddress(
            msg.sender,
            vm.getNonce(msg.sender) + 1
        );

        // Deploy nyxETH with the computed nyxStake address
        token = new nyxETH(stakeAddress);

        // Deploy nyxStake with the token address (cast to interface)
        stake = new nyxStake(InyxETH(address(token)));

        // Log deployed addresses
        console.log("===========================================");
        console.log("Deployment Complete!");
        console.log("===========================================");
        console.log("nyxETH Token Address:", address(token));
        console.log("nyxStake Contract Address:", address(stake));
        console.log("===========================================");

        vm.stopBroadcast();
    }
}
