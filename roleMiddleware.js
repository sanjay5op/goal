const AppError = require('../utils/AppError');
const Subscription = require('../models/Subscription');

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return next(new AppError('Forbidden', 403));
  }

  next();
};

const requireSubscriber = async (req, res, next) => {
  try {
    if (!req.user) {
      return next(new AppError('Unauthorized', 401));
    }

    const subscription = await Subscription.findOne({
      userId: req.user.userId,
      status: 'active',
    });

    if (!subscription) {
      return next(new AppError('Active subscription required', 403));
    }

    req.subscription = subscription;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { requireAdmin, requireSubscriber };
