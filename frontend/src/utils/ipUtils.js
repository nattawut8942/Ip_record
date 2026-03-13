/**
 * Sort IP addresses numerically (e.g. 192.168.1.2 before 192.168.1.10)
 */
export const sortByIP = (a, b) => {
  const aParts = (a.address || '0.0.0.0').split('.').map(Number);
  const bParts = (b.address || '0.0.0.0').split('.').map(Number);
  for (let i = 0; i < 4; i++) {
    if (aParts[i] !== bParts[i]) return (aParts[i] || 0) - (bParts[i] || 0);
  }
  return 0;
};

/**
 * Extract subnet prefix from IP (e.g. "192.168.1.50" → "192.168.1")
 */
export const getSubnetPrefix = (address = '') => {
  const parts = address.split('.');
  if (parts.length === 4) return `${parts[0]}.${parts[1]}.${parts[2]}`;
  return null;
};

/**
 * Get unique subnet list from IP records array
 */
export const extractSubnets = (ips = []) => {
  const set = new Set();
  ips.forEach((ip) => {
    const prefix = getSubnetPrefix(ip.address);
    if (prefix) set.add(prefix);
  });
  return Array.from(set).sort();
};
