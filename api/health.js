export default function handler(_req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'joseph-bebi-portfolio',
    timestamp: new Date().toISOString(),
  });
}
