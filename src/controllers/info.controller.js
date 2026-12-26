// GET /
function getApiInfo(req, res) {
  res.status(200).json({
    fullName: 'Balakhazy Askar',
    group: 'SE-2532',
    variant: 4,
    resource: 'Products',
    endpoints: [
      'GET /',
      'GET /api/products',
      'GET /api/products/:id',
      'POST /api/products',
      'PUT /api/products/:id',
      'PATCH /api/products/:id',
      'DELETE /api/products/:id',
    ],
  });
}

module.exports = { getApiInfo };
