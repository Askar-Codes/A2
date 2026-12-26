const HttpError = require('../utils/HttpError');

function methodNotAllowed(...allowedMethods) {
  return (req, res) => {
    res.set('Allow', allowedMethods.join(', '));
    throw new HttpError(405, 'Method not allowed');
  };
}

module.exports = methodNotAllowed;
