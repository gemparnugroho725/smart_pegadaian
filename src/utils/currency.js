// Currency formatting utilities

export const formatIDR = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);
};

export const formatETH = (value, decimals = 4) => {
  const num = parseFloat(value);
  if (isNaN(num)) return '0 ETH';
  return `${num.toFixed(decimals)} ETH`;
};

export const formatUSD = (value, decimals = 2) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
};

export const formatNumber = (value, decimals = 2) => {
  const num = parseFloat(value);
  if (isNaN(num)) return '0';
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(num);
};

// Convert ETH to IDR (mock exchange rate - in production, fetch from API)
export const ethToIDR = (ethAmount, ethPriceIDR = 50000000) => {
  return parseFloat(ethAmount) * ethPriceIDR;
};

// Get gold price in IDR per gram (mock - in production, fetch from API)
export const getGoldPriceIDR = () => {
  return 1150000; // Rp 1.150.000 per gram
};

// Calculate gold value in ETH
export const goldToETH = (grams, goldPriceIDR = 1150000, ethPriceIDR = 50000000) => {
  const goldValueIDR = grams * goldPriceIDR;
  return goldValueIDR / ethPriceIDR;
};
