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

function testMint() public {
samcoin.mint(address(this), 200);
assert(samcoin.totalSupply() == 200);
}

function test_fail_mint() public {
vm.startPrank(address(samcoin));
samcoin.mint(address(this), 200);
assert(samcoin.totalSupply() == 200);
}
}