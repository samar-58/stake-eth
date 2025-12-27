// SPDX-License-Identifier: UNLICENSED

pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {Samcoin} from "../src/Samcoin.sol";

contract SamcoinTest is Test {
    Samcoin public samcoin;

 function setUp() public {
 samcoin = new Samcoin(address(this));
 }

 function testInitialSupply() public {
assert(samcoin.totalSupply() == 0);
    }
}