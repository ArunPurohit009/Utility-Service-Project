const { getCache } = require("../service/cacheService");

function cacheMiddleware(keyBuilder, ttl = 60) {
  return async (req, res, next) => {
    const key = typeof keyBuilder === "function" ? keyBuilder(req) : keyBuilder;

    const cachedData = await getCache(key);
    if (cachedData) {
      return res.status(200).json({
        success: true,
        data: cachedData,
        cached: true,
      });
    }

    // Override res.json to save data in cache
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      if (body?.data) {
        const { setCache } = require("../service/cacheService");
        setCache(key, body.data, ttl);
      }
      return originalJson(body);
    };

    next();
  };
}

module.exports = cacheMiddleware;
