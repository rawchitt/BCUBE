// RoyaltySplitter_ABI.js
// This matches the deployment logic in artist-app.js exactly

export const RoyaltySplitter_ABI = [
    {
        "inputs": [
            { "internalType": "address payable", "name": "_artist", "type": "address" },
            { "internalType": "address payable", "name": "_platform", "type": "address" },
            { "internalType": "uint256", "name": "_artistShare", "type": "uint256" },
            { "internalType": "uint256", "name": "_platformShare", "type": "uint256" }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "artist",
        "outputs": [{ "internalType": "address payable", "name": "", "type": "address" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "platform",
        "outputs": [{ "internalType": "address payable", "name": "", "type": "address" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "stateMutability": "payable",
        "type": "receive"
    }
];