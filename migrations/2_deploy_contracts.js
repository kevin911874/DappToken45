var DappToken45 = artifacts.require("./DappToken45.sol");
var DappToken45Sale = artifacts.require("./DappToken45Sale.sol");

module.exports = function(deployer) {
  deployer.deploy(DappToken45, 1000000).then(function() {
    var tokenPrice = 1000000000000000; // in wei = 0.001 ETH
    return deployer.deploy(DappToken45Sale, DappToken45.address, tokenPrice);
  }).then(function() {
    return DappToken45.deployed();
  }).then(function(tokenInstance) {
    // Transfer 750,000 tokens to the token sale contract (75% of total supply)
    return tokenInstance.transfer(DappToken45Sale.address, 750000);
  });
};