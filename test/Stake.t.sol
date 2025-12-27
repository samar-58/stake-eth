// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {Stake} from "../src/Stake.sol";

contract CounterTest is Test {
    Stake public stake;

//to make this contract receive eth when called unstake
receive() external payable{}

    function setUp() public {
        stake = new Stake();
    }

    function test_stake() public {
        uint value = 10 ether;
         stake.stake{value:value}();
         assert(stake.totalStake()==value);
         assert(stake.stakesOf(address(this))== value);
    }

function test_unstake() public {
uint value = 10 ether;
stake.stake{value:value}();
stake.unstake(1 ether);
assert(stake.totalStake()== 9 ether);
assert(stake.stakesOf(address(this))== 9 ether);
}
}
