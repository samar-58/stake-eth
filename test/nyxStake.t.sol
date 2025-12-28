// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {nyxStake, InyxETH} from "../src/nyxStake.sol";
import {nyxETH} from "../src/nyxETH.sol";

contract nyxStakeTest is Test {
    nyxStake public stake;
    nyxETH public nyx;
//to make this contract receive eth when called unstake
receive() external payable{}

//as both contract needs each other's address while deployment we deploy nyxETH with a dummy address then
//put the nyx address while deploying stake and then changing contract address in nyx to the deployed one
    function setUp() public {
         nyx = new nyxETH(address(this)); //dummy contract address
        stake = new nyxStake(InyxETH(address(nyx)));
        nyx.changeStakingContract(address(stake)); //actual staking address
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

function test_get_rewards() public {
uint value = 1 ether;
stake.stake{value:value}();
vm.warp(block.timestamp + 1);
uint rewards = stake.getRewards();
assert(rewards == 1 ether);
}

function test_complex_get_rewards() public {
uint value = 1 ether;
stake.stake{value:value}();
vm.warp(block.timestamp + 1);
stake.stake{value:value}();
vm.warp(block.timestamp + 1);
uint rewards = stake.getRewards();
assert(rewards == 3 ether);
}

function test_claim_rewards() public {
uint value = 1 ether;
stake.stake{value:value}();
vm.warp(block.timestamp + 1);
stake.claimRewards();
assert(nyx.balanceOf(address(this)) == 1 ether);
}

}
