const errorHandler = (error, req, res, next) => {
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ message: errors[0] || 'Validation failed' });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  console.error(error);
  res.status(500).json({ message: 'Something went wrong' });
};

module.exports = errorHandler;
