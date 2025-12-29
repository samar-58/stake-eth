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

// Test stake with zero amount should fail
function test_fail_stake_zero() public {
    vm.expectRevert("Invalid amount");
    stake.stake{value: 0}();
}

// Test unstake with zero amount should fail
function test_fail_unstake_zero() public {
    stake.stake{value: 10 ether}();
    vm.expectRevert("Invalid amount");
    stake.unstake(0);
}

// Test multiple stakes from same user
function test_multiple_stakes() public {
    stake.stake{value: 5 ether}();
    assertEq(stake.totalStake(), 5 ether);
    assertEq(stake.stakesOf(address(this)), 5 ether);
    
    stake.stake{value: 3 ether}();
    assertEq(stake.totalStake(), 8 ether);
    assertEq(stake.stakesOf(address(this)), 8 ether);
    
    stake.stake{value: 2 ether}();
    assertEq(stake.totalStake(), 10 ether);
    assertEq(stake.stakesOf(address(this)), 10 ether);
}

// Test unstake all (full unstake)
function test_unstake_all() public {
    uint value = 10 ether;
    stake.stake{value: value}();
    
    uint balanceBefore = address(this).balance;
    stake.unstake(value);
    uint balanceAfter = address(this).balance;
    
    assertEq(stake.totalStake(), 0);
    assertEq(stake.stakesOf(address(this)), 0);
    assertEq(balanceAfter - balanceBefore, value);
}

// Test rewards after partial unstake
function test_rewards_after_partial_unstake() public {
    stake.stake{value: 10 ether}();
    vm.warp(block.timestamp + 1);
    
    // Unstake half
    stake.unstake(5 ether);
    
    // Wait another second with remaining 5 ether staked
    vm.warp(block.timestamp + 1);
    
    // Should have: 1 second * 10 ether (before unstake) + 1 second * 5 ether (after unstake) = 15 ether
    uint rewards = stake.getRewards();
    assertEq(rewards, 15 ether);
}

// Test claim rewards multiple times
function test_multiple_claim_rewards() public {
    stake.stake{value: 1 ether}();
    vm.warp(block.timestamp + 1);
    stake.claimRewards();
    assertEq(nyx.balanceOf(address(this)), 1 ether);
    
    vm.warp(block.timestamp + 1);
    stake.claimRewards();
    assertEq(nyx.balanceOf(address(this)), 2 ether);
    
    vm.warp(block.timestamp + 1);
    stake.claimRewards();
    assertEq(nyx.balanceOf(address(this)), 3 ether);
}

// Test getRewards after claiming (should reset unclaimed but continue accumulating)
function test_get_rewards_after_claim() public {
    stake.stake{value: 1 ether}();
    vm.warp(block.timestamp + 1);
    
    uint rewardsBefore = stake.getRewards();
    assertEq(rewardsBefore, 1 ether);
    
    stake.claimRewards();
    
    // Immediately after claiming, rewards should be 0
    uint rewardsAfter = stake.getRewards();
    assertEq(rewardsAfter, 0);
    
    // Wait another second, should accumulate new rewards
    vm.warp(block.timestamp + 1);
    uint rewardsLater = stake.getRewards();
    assertEq(rewardsLater, 1 ether);
}

// Test rewards accumulation over longer periods
function test_rewards_long_period() public {
    stake.stake{value: 1 ether}();
    vm.warp(block.timestamp + 100);
    
    uint rewards = stake.getRewards();
    assertEq(rewards, 100 ether);
}

// Test multiple users staking simultaneously
function test_multiple_users_staking() public {
    address user1 = address(0x1);
    address user2 = address(0x2);
    address user3 = address(0x3);
    
    vm.deal(user1, 10 ether);
    vm.deal(user2, 10 ether);
    vm.deal(user3, 10 ether);
    
    vm.prank(user1);
    stake.stake{value: 5 ether}();
    
    vm.prank(user2);
    stake.stake{value: 3 ether}();
    
    vm.prank(user3);
    stake.stake{value: 2 ether}();
    
    assertEq(stake.totalStake(), 10 ether);
    assertEq(stake.stakesOf(user1), 5 ether);
    assertEq(stake.stakesOf(user2), 3 ether);
    assertEq(stake.stakesOf(user3), 2 ether);
}

// Test edge case: stake, wait, unstake, then stake again
function test_stake_unstake_restake() public {
    stake.stake{value: 5 ether}();
    vm.warp(block.timestamp + 1);
    
    stake.unstake(5 ether);
    assertEq(stake.totalStake(), 0);
    assertEq(stake.stakesOf(address(this)), 0);
    
    stake.stake{value: 3 ether}();
    assertEq(stake.totalStake(), 3 ether);
    assertEq(stake.stakesOf(address(this)), 3 ether);
    
    vm.warp(block.timestamp + 1);
    uint rewards = stake.getRewards();
    // Should have rewards from first stake period (5 ether * 1 second) + new stake period (3 ether * 1 second)
    assertEq(rewards, 8 ether);
}

// Test that unclaimed rewards persist after unstaking
function test_unclaimed_rewards_persist_after_unstake() public {
    stake.stake{value: 10 ether}();
    vm.warp(block.timestamp + 1);
    
    // Unstake all but don't claim rewards
    stake.unstake(10 ether);
    
    // Rewards should still be claimable
    uint rewards = stake.getRewards();
    assertEq(rewards, 10 ether);
    
    stake.claimRewards();
    assertEq(nyx.balanceOf(address(this)), 10 ether);
}

// Test totalStake with multiple users unstaking
function test_totalStake_multiple_users() public {
    address user1 = address(0x1);
    address user2 = address(0x2);
    
    vm.deal(user1, 10 ether);
    vm.deal(user2, 10 ether);
    
    vm.prank(user1);
    stake.stake{value: 5 ether}();
    
    vm.prank(user2);
    stake.stake{value: 5 ether}();
    
    assertEq(stake.totalStake(), 10 ether);
    
    vm.prank(user1);
    stake.unstake(2 ether);
    
    assertEq(stake.totalStake(), 8 ether);
    assertEq(stake.stakesOf(user1), 3 ether);
    assertEq(stake.stakesOf(user2), 5 ether);
    
    vm.prank(user2);
    stake.unstake(3 ether);
    
    assertEq(stake.totalStake(), 5 ether);
    assertEq(stake.stakesOf(user1), 3 ether);
    assertEq(stake.stakesOf(user2), 2 ether);
}

// Test userInfo values directly
function test_userInfo_values() public {
    stake.stake{value: 5 ether}();
    
    (uint256 stakedAmount, uint256 unclaimedRewards, uint256 lastUpdateTime) = stake.userInfo(address(this));
    assertEq(stakedAmount, 5 ether);
    assertEq(unclaimedRewards, 0);
    assertGt(lastUpdateTime, 0);
    
    vm.warp(block.timestamp + 1);
    stake.stake{value: 3 ether}();
    
    (stakedAmount, unclaimedRewards, lastUpdateTime) = stake.userInfo(address(this));
    assertEq(stakedAmount, 8 ether);
    assertEq(unclaimedRewards, 5 ether); // 5 ether * 1 second
}

// Test that rewards don't accumulate when stakedAmount is 0
function test_no_rewards_when_staked_zero() public {
    stake.stake{value: 5 ether}();
    vm.warp(block.timestamp + 1);
    
    stake.unstake(5 ether);
    
    // Wait after unstaking everything
    vm.warp(block.timestamp + 10);
    
    // Rewards should be the same as before (only from the period when we had stake)
    uint rewards = stake.getRewards();
    assertEq(rewards, 5 ether);
}

// Test unstake and verify ETH balance
function test_unstake_eth_balance() public {
    uint initialBalance = address(this).balance;
    stake.stake{value: 10 ether}();
    
    uint balanceAfterStake = address(this).balance;
    assertEq(balanceAfterStake, initialBalance - 10 ether);
    
    stake.unstake(5 ether);
    uint balanceAfterUnstake = address(this).balance;
    assertEq(balanceAfterUnstake, initialBalance - 5 ether);
}

// Test complex scenario: multiple operations
function test_complex_scenario() public {
    address user1 = address(0x1);
    address user2 = address(0x2);
    
    vm.deal(user1, 20 ether);
    vm.deal(user2, 20 ether);
    
    // User1 stakes
    vm.prank(user1);
    stake.stake{value: 10 ether}();
    
    vm.warp(block.timestamp + 1);
    
    // User2 stakes
    vm.prank(user2);
    stake.stake{value: 5 ether}();
    
    vm.warp(block.timestamp + 1);
    
    // User1 unstakes partially
    vm.prank(user1);
    stake.unstake(3 ether);
    
    vm.warp(block.timestamp + 1);
    
    // User1 claims rewards
    vm.prank(user1);
    stake.claimRewards();
    
    // Check final state
    assertEq(stake.totalStake(), 12 ether); // 7 ether (user1) + 5 ether (user2)
    assertEq(stake.stakesOf(user1), 7 ether);
    assertEq(stake.stakesOf(user2), 5 ether);
    
    // User1 should have received rewards: 10 ether * 1 second (before user2) + 10 ether * 1 second (before unstake) + 7 ether * 1 second (after unstake) = 27 ether
    assertEq(nyx.balanceOf(user1), 27 ether);
    
    // User2 rewards: 5 ether * 2 seconds = 10 ether
    vm.prank(user2);
    uint user2Rewards = stake.getRewards();
    assertEq(user2Rewards, 10 ether);
}

// Test getRewards for user with no stake
function test_get_rewards_no_stake() public {
    uint rewards = stake.getRewards();
    assertEq(rewards, 0);
}

// Test unstake exact amount
function test_unstake_exact_amount() public {
    stake.stake{value: 10 ether}();
    stake.unstake(10 ether);
    assertEq(stake.totalStake(), 0);
    assertEq(stake.stakesOf(address(this)), 0);
}

// Test rewards calculation with multiple time periods
function test_rewards_multiple_time_periods() public {
    stake.stake{value: 2 ether}();
    vm.warp(block.timestamp + 5);
    
    stake.stake{value: 3 ether}();
    vm.warp(block.timestamp + 3);
    
    // Rewards: (2 ether * 5 seconds) + (5 ether * 3 seconds) = 10 ether + 15 ether = 25 ether
    uint rewards = stake.getRewards();
    assertEq(rewards, 25 ether);
}

}
