// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NftCollection is ERC721, Ownable {
    uint256 public maxSupply;
    uint256 public totalSupply;

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 maxSupply_
    )
        ERC721(name_, symbol_)
        Ownable(msg.sender)
    {
        maxSupply = maxSupply_;
    }

    function mint(address to, uint256 tokenId) external onlyOwner {
        require(tokenId > 0, "invalid tokenId");
        require(_ownerOf(tokenId) == address(0), "already minted");
        require(totalSupply < maxSupply, "max supply reached");

        totalSupply++;
        _safeMint(to, tokenId);
    }
}
