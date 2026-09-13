export const verifyServiceToken = (req, res, next) => {
  const token = req.headers['x-service-token'];

  if (!token || token !== process.env.SERVICE_TOKEN) {
    return res.status(401).json({
      status: 'fail',
      message: 'Invalid service token',
    });
  }

  next();
};
