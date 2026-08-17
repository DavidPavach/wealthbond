// ID Types
export const ID_TYPES = [
  { value: "passport", label: "Passport" },
  { value: "drivers_license", label: "Driver's License" },
  { value: "national_id", label: "National ID Card" },
  { value: "residence_permit", label: "Residence Permit" },
]

// Gender options
export const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "prefer not to say", label: "Prefer not to say" },
]

// Maximum file size (50MB in bytes)
export const MAX_FILE_SIZE = 50 * 1024 * 1024;

// For the Profile Image upload
export const ACCEPTED_IMAGE_TYPES = [
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp",
	"image/gif",
	"image/svg+xml",
];

export const COINS = ["bitcoin", "ethereum", "tether trc20", "binance coin", "solana"]

export type CoinKey = keyof typeof coinMeta;
export type MarketRow = {
  key: CoinKey;
  symbol: string;
  name: string;
  logo: string;
  price: number;
  change24h: number;
};

// Map complex coin names to API (Price) keys
export const coinMap: Record<string, string> = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  'tether trc20': 'tether',
  solana: 'solana',
  "binance coin": 'binancecoin'
};

// Coin Logos, Symbol and Name
export const coinMeta: Record<string, { name: string; symbol: string; logo: string }> = {
  bitcoin: { name: "Bitcoin", symbol: "BTC", logo: "/coins/bitcoin.svg" },
  ethereum: { name: "Ethereum", symbol: "ETH", logo: "/coins/ethereum.svg" },
  "tether trc20": { name: "Tether TRC20", symbol: "USDT", logo: "/coins/tether.svg" },
  "tether erc20": { name: "Tether ERC20", symbol: "USDT", logo: "/coins/tether.svg" },
  solana: { name: "Solana", symbol: "SOL", logo: "/coins/solana.svg" },
  "binance coin": { name: "Binance Coin", symbol: "BNB", logo: "/coins/bnb.svg" },
};

// Minimum Deposit
export const MINI_DEPOSIT_USD = import.meta.env.VITE_MINI_DEPOSIT_USD;

// Coin Wallets and QR Codes
export const paymentMeta: Record<string, { qrCode: string, walletAddress: string }> = {
  bitcoin: { qrCode: "/wallets/btc.jpeg", walletAddress: "bc1q79f0n0adcu22pzgydu6y9llygn69z3he39ltef" },
  ethereum: { qrCode: "/wallets/eth.jpeg", walletAddress: "0x24D1D0F20c509e016Af35a820e01396150A72059" },
  "tether trc20": { qrCode: "/wallets/trc20.jpeg", walletAddress: "TA24HndoqJhu75tY9HWNSvezLDH5SmXTst" },
  solana: { qrCode: "/wallets/sol.jpeg", walletAddress: "2e5mYfXhMHp7pTQeRw8Xmpedftk93aHro914Lc1od8Aa" },
  "binance coin": { qrCode: "/wallets/bnb.jpeg", walletAddress: "0x24D1D0F20c509e016Af35a820e01396150A72059" },
}