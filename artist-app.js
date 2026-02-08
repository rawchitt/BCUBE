import { MusicNFT_ABI } from "./MusicNFT_ABI.js";
import { RoyaltySplitter_ABI } from "./RoyaltySplitter_ABI.js";
import RoyaltySplitter_BYTECODE from "./RoyaltySplitter_BYTECODE.js";

// ===================================
// CONFIGURATION
// ===================================
const CONTRACT_ADDRESS = "0x57098a7312Da879B88579F8031642b58b8B0f3C4";
const PLATFORM_ADDRESS = "0x28EA97516260267AcF9e49cc090815f4452D882c";
const ARTIST_SHARE = 90;
const PLATFORM_SHARE = 10;

let provider, signer, userAddress, currentSongData = null;

// ===================================
// WALLET CONNECTION
// ===================================
async function connectWallet() {
    if (typeof window.ethereum === 'undefined') {
        showError('MetaMask is not installed.');
        return;
    }

    try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        userAddress = accounts[0];
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();

        window.musicNFTContract = new ethers.Contract(CONTRACT_ADDRESS, MusicNFT_ABI, signer);

        const balance = await provider.getBalance(userAddress);
        document.getElementById('userBalance').textContent = parseFloat(ethers.utils.formatEther(balance)).toFixed(4);
        document.getElementById('walletAddress').textContent = `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
        document.getElementById('walletInfo').classList.remove('hidden');
        document.getElementById('connectWalletText').textContent = 'Connected';
        document.getElementById('uploadSongBtn').disabled = false;

    } catch (error) {
        showError('Failed to connect wallet.');
    }
}
document.getElementById('connectWalletBtn').addEventListener('click', connectWallet);

// ===================================
// PREPARE DATA
// ===================================
document.getElementById('uploadSongBtn').addEventListener('click', () => {
    const ipfsHash = document.getElementById('ipfsHash').value.trim();
    const title = document.getElementById('songTitle').value.trim();
    const price = document.getElementById('songPrice').value.trim();

    if (!ipfsHash || !title || !price) {
        showError('Please fill in all fields');
        return;
    }

    currentSongData = { ipfsHash, title, price };
    document.getElementById('mintSongName').textContent = title;
    document.getElementById('mintPrice').textContent = `${price} ETH`;
    document.getElementById('mintSongBtn').disabled = false;
});

// ===================================
// MINTING LOGIC
// ===================================
async function mintSongNFT() {
    if (!currentSongData || !window.musicNFTContract) return;
    const mintBtn = document.getElementById('mintSongBtn');

    try {
        mintBtn.disabled = true;
        mintBtn.textContent = "Deploying Splitter...";

        // 1. Deploy Royalty Splitter
        const Factory = new ethers.ContractFactory(RoyaltySplitter_ABI, RoyaltySplitter_BYTECODE, signer);
        const royaltySplitter = await Factory.deploy(userAddress, PLATFORM_ADDRESS, ARTIST_SHARE, PLATFORM_SHARE);
        await royaltySplitter.deployed();

        // 2. Mint NFT using Teerth's 3-parameter function
        mintBtn.textContent = "Minting NFT...";
        const priceWei = ethers.utils.parseEther(currentSongData.price);
        const tx = await window.musicNFTContract.mintSong(
            currentSongData.ipfsHash, 
            priceWei, 
            royaltySplitter.address
        );

        await tx.wait();
        showSuccess('Success!', 'Song minted successfully with a linked Royalty Splitter!');
        mintBtn.textContent = "Minted!";

    } catch (error) {
        showError(error.reason || error.message);
        mintBtn.disabled = false;
        mintBtn.textContent = "Mint NFT";
    }
}
document.getElementById('mintSongBtn').addEventListener('click', mintSongNFT);

// ===================================
// UI HELPERS
// ===================================
function showSuccess(title, message) {
    document.getElementById('successTitle').textContent = title;
    document.getElementById('successMessage').textContent = message;
    document.getElementById('successModal').classList.remove('hidden');
}

function showError(message) {
    document.getElementById('errorMessage').textContent = message;
    document.getElementById('errorModal').classList.remove('hidden');
}