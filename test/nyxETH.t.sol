// SPDX-License-Identifier: UNLICENSED

pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {nyxETH} from "../src/nyxETH.sol";

contract nyxETHTest is Test {
    nyxETH public nyx;

    function setUp() public {
        nyx = new nyxETH(address(this));
    }

    function testInitialSupply() public {
        assert(nyx.totalSupply() == 0);
    }

    function testMint() public {
        nyx.mint(address(this), 200);
        assert(nyx.totalSupply() == 200);
    }

    function test_fail_mint() public {
        vm.startPrank(address(nyx));
        vm.expectRevert("Not allowed to mint token");
        nyx.mint(address(this), 200);
        vm.stopPrank();
    }

    function testChangeStakingContract() public {
        address newStakingContract = 0xb5886C64AeB3Cdfd90b66C3297D1256C2C8d27a0;
        nyx.changeStakingContract(newStakingContract);
        assert(nyx.getStakingContract() == newStakingContract);
        vm.startPrank(newStakingContract);
        nyx.mint(address(this), 200);
        assert(nyx.totalSupply() == 200);
    }
}
