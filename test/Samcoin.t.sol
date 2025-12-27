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
vm.expectRevert("Not allowed to mint token");
samcoin.mint(address(this), 200);
vm.stopPrank();
}

function testChangeStakingContract() public {
address newStakingContract = 0xb5886C64AeB3Cdfd90b66C3297D1256C2C8d27a0;
samcoin.changeStakingContract(newStakingContract);
assert(samcoin.getStakingContract() == newStakingContract);
vm.startPrank(newStakingContract);
samcoin.mint(address(this), 200);
assert(samcoin.totalSupply() == 200);
}
}