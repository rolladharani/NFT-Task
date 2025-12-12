const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NftCollection (basic + core features)", function () {
  let nft, owner, addr1, addr2;

  beforeEach(async () => {
    [owner, addr1, addr2] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("NftCollection");
    nft = await Factory.deploy("MyNFT", "MNFT", 5);

    if (nft.waitForDeployment) {
      await nft.waitForDeployment();
    }
  });

  it("deploys with correct maxSupply and zero totalSupply", async function () {
    expect(await nft.maxSupply()).to.equal(5);
    expect(await nft.totalSupply()).to.equal(0);
  });

  it("owner can mint", async function () {
    await nft.mint(addr1.address, 1);
    expect(await nft.ownerOf(1)).to.equal(addr1.address);
  });

  it("non-owner cannot mint", async function () {
    await expect(nft.connect(addr1).mint(addr1.address, 2)).to.be.reverted;
  });

  it("cannot mint same token twice", async function () {
    await nft.mint(owner.address, 3);
    await expect(nft.mint(owner.address, 3)).to.be.revertedWith("already minted");
  });

  it("cannot mint beyond maxSupply", async function () {
    for (let i = 1; i <= 5; i++) {
      await nft.mint(owner.address, i);
    }
    await expect(nft.mint(owner.address, 6)).to.be.revertedWith("max supply reached");
  });

  it("owner can transfer token", async function () {
    await nft.mint(addr1.address, 10);
    await nft.connect(addr1).transferFrom(addr1.address, addr2.address, 10);
    expect(await nft.ownerOf(10)).to.equal(addr2.address);
  });
});
