const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Deploying GoldPawnContract...");

  const GoldPawnContract = await hre.ethers.getContractFactory("GoldPawnContract");
  const goldPawnContract = await GoldPawnContract.deploy();

  await goldPawnContract.waitForDeployment();

  const address = await goldPawnContract.getAddress();
  console.log(`GoldPawnContract deployed to: ${address}`);

  // Save contract address and ABI to src folder
  const contractData = {
    address: address,
    abi: JSON.parse(goldPawnContract.interface.formatJson())
  };

  const contractsDir = path.join(__dirname, "..", "src", "contracts");
  
  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(contractsDir, "GoldPawnContract.json"),
    JSON.stringify(contractData, null, 2)
  );

  console.log("Contract ABI and address saved to src/contracts/GoldPawnContract.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
