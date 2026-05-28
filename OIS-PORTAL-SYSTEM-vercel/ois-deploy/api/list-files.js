// On Vercel (serverless), the filesystem is ephemeral — uploaded files don't persist.
// We return the default static CSV files that are bundled with the deployment.
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Return the default bundled data files
  const files = [
    { name: 'CAS_all_2026-05-08.csv',                              path: '/data/CAS_all_2026-05-08.csv' },
    { name: 'bedridden_requests.csv',                              path: '/data/bedridden_requests.csv' },
    { name: 'device_claims.csv',                                   path: '/data/device_claims.csv' },
    { name: 'medicine_claims.csv',                                 path: '/data/medicine_claims.csv' },
    { name: 'claimants_CLAIMANTS_SYSTEM_FINAL_DATA-Sheet1.csv',   path: '/data/claimants_CLAIMANTS_SYSTEM_FINAL_DATA-Sheet1.csv' },
  ];

  res.status(200).json({ success: true, files });
}
