// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {nyxStake} from "../src/nyxStake.sol";

contract nyxStakeTest is Test {
    nyxStake public stake;

//to make this contract receive eth when called unstake
receive() external payable{}

    function setUp() public {
        stake = new nyxStake();
    }

    function test_stake() public {
        uint value = 10 ether;
         stake.stake{value:value}();
         assert(stake.totalStake()==value);
         assert(stake.stakesOf(address(this))== value);
    }

function test_stake_user() public {
    uint value = 10 ether;
    address newUser = 0xb5886C64AeB3Cdfd90b66C3297D1256C2C8d27a0;

    vm.startPrank(newUser);
    vm.deal(newUser, value);
    stake.stake{value: 1 ether}();
    assert(stake.stakesOf(newUser) == 1 ether);
    assertEq(newUser.balance, 9 ether);
}

function test_unstake() public {
uint value = 10 ether;
stake.stake{value:value}();
stake.unstake(1 ether);
assert(stake.totalStake()== 9 ether);
assert(stake.stakesOf(address(this))== 9 ether);
}

function test_unstake_user() public {
uint value = 10 ether;
address newUser = 0xb5886C64AeB3Cdfd90b66C3297D1256C2C8d27a0;
vm.startPrank(newUser);
vm.deal(newUser, value);
stake.stake{value:value}();
stake.unstake(1 ether);
assert(stake.totalStake()== 9 ether);
assert(stake.stakesOf(address(newUser))== 9 ether);
}

function test_fail_unstake() public {
uint value = 10 ether;
stake.stake{value:value}();
vm.expectRevert("Insufficient stake");
stake.unstake(12 ether);
}

function test_fail_unstake_user() public {
uint value = 10 ether;
address newUser = 0xb5886C64AeB3Cdfd90b66C3297D1256C2C8d27a0;
vm.startPrank(newUser);
vm.deal(newUser, value);
stake.stake{value:value}();
vm.expectRevert("Insufficient stake");
stake.unstake(11 ether);

}
}
