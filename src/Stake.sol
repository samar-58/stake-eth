// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

contract Stake {
mapping(address => uint) public stakes;
uint public totalStake;


function stake() public payable {

require(msg.value > 0, "Invalid amount");

stakes[msg.sender] += msg.value;
totalStake += msg.value;
}

function unstake(uint _amount) public {

require(_amount > 0,"Invalid amount");
require(stakes[msg.sender] >= _amount, "Insufficient stake");

stakes[msg.sender] -= _amount;
totalStake -= _amount;

(bool sent,)=payable(msg.sender).call{value:_amount}("");
require(sent,"Ether not sent");
}

function stakesOf(address _address) public view returns(uint){
return stakes[_address];
}
}
