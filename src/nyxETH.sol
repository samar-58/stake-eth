// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract nyxETH is ERC20 {
    address stakingContract;
    address owner;

    constructor(address _address) ERC20("Samcoin", "SC") {
        stakingContract = _address;
        owner = msg.sender;
    }

    modifier onlyContract() {
        require(msg.sender == stakingContract, "No authority");
        _;
    }

    function mint(address to, uint amount) public onlyContract() {
        _mint(to, amount);
    }

    function changeStakingContract(address _address) public onlyContract() {
        stakingContract = _address;
    }

    function getStakingContract() public view returns (address) {
        return stakingContract;
    }
}
