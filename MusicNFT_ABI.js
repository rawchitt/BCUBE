// MusicNFT_ABI.js
export const MusicNFT_ABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "_ipfsHash", "type": "string" },
            { "internalType": "uint256", "name": "_pricePerPlay", "type": "uint256" },
            { "internalType": "address", "name": "_royaltySplitter", "type": "address" }
        ],
        "name": "mintSong",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "tokenId", "type": "uint256" }],
        "name": "playSong",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    }
];