let provider;
let signer;
let contract;

const contractAddress = "0x160C0C083175b81c1ecD1f422A893B6Ac4A18F8a";

async function connectWallet() {
    if (!window.ethereum) {
        alert("Install MetaMask");
        return;
    }

    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    signer = await provider.getSigner();
    const address = await signer.getAddress();

    document.getElementById("walletAddress").innerText =
        "Connected: " + address;

    contract = new ethers.Contract(contractAddress, abi, signer);
}

async function vote(candidateId) {
    try {
        console.log("Voting for:", candidateId);

        const tx = await contract.vote(Number(candidateId));
        console.log("Transaction sent:", tx);

        await tx.wait();
        alert("Vote successful!");

    } catch (err) {
        console.log("FULL ERROR:", err);

        alert(err?.reason || err?.message || "Voting failed");
    }
}

async function loadResults() {
    try {
        const a = await contract.getResults(1);
        const b = await contract.getResults(2);
        const c = await contract.getResults(3);

        document.getElementById("a").innerText = a.toString();
        document.getElementById("b").innerText = b.toString();
        document.getElementById("c").innerText = c.toString();
    } catch (err) {
        console.log(err);
        alert("Connect wallet first");
    }
}