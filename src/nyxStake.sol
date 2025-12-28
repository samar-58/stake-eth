// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

interface InyxETH {
    function mint(address to, uint amount) external;
}

contract nyxStake {
    uint public totalStake;
    uint public constant REWARD_DIVISOR = 1;

    InyxETH public nyxETH;

    struct UserInfo {
        uint256 stakedAmount;
        uint256 unclaimedRewards;
        uint256 lastUpdateTime;
    }

    mapping(address => UserInfo) public userInfo;

    constructor(InyxETH _token) {
        nyxETH = _token;
    }

    function _updateReward(address _user) internal {
        UserInfo storage user = userInfo[_user];

        if (user.lastUpdateTime == 0) {
            user.lastUpdateTime = block.timestamp;
            return;
        }

        uint256 timeDiff = block.timestamp - user.lastUpdateTime;
        if (timeDiff == 0) {
            return;
        }

        uint256 additionalReward = (user.stakedAmount * timeDiff) /
            REWARD_DIVISOR;
        user.unclaimedRewards += additionalReward;
        user.lastUpdateTime = block.timestamp;
    }

    function stake() public payable {
        require(msg.value > 0, "Invalid amount");

        _updateReward(msg.sender);

        userInfo[msg.sender].stakedAmount += msg.value;
        totalStake += msg.value;
    }

    function unstake(uint _amount) public {
        require(_amount > 0, "Invalid amount");
        require(
            userInfo[msg.sender].stakedAmount >= _amount,
            "Insufficient stake"
        );

        _updateReward(msg.sender);

        userInfo[msg.sender].stakedAmount -= _amount;
        totalStake -= _amount;

        (bool sent, ) = payable(msg.sender).call{value: _amount}("");
        require(sent, "Ether not sent");
    }

    function stakesOf(address _address) public view returns (uint) {
        return userInfo[_address].stakedAmount;
    }

    function claimRewards() public {
        _updateReward(msg.sender);
        UserInfo storage user = userInfo[msg.sender];

        nyxETH.mint(msg.sender, user.unclaimedRewards);
        user.unclaimedRewards = 0;
    }

    function getRewards() public view returns (uint) {
        UserInfo storage user = userInfo[msg.sender];
        uint256 timeDiff = block.timestamp - user.lastUpdateTime;

        if (timeDiff == 0) {
            return user.unclaimedRewards;
        }

        uint256 additionalReward = (user.stakedAmount * timeDiff) /
            REWARD_DIVISOR;
        uint currentRewards = user.unclaimedRewards + additionalReward;
        return currentRewards;
    }
}
