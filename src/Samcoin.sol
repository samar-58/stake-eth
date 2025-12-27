// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract Samcoin is ERC20 {
address stakingContract;
address owner;

constructor(address _address) ERC20("Samcoin", "SC") {
stakingContract = _address;
owner = msg.sender;
}

function mint(address _address, uint amount) public {
require(stakingContract == msg.sender, "Not allowed to mint token");
_mint(_address, amount);
}

function changeStakingContract(address _address) public {
require(owner == msg.sender, "Not allowed to change the contract");
stakingContract = _address;
}

function getStakingContract() view public returns(address){
    return stakingContract;
}
}