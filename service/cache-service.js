const redis = require("../config/redis");

async function setCache(key, data, ttl = 60) {
  try {
    await redis.set(key, JSON.stringify(data), "EX", ttl); // expires in ttl seconds
  } catch (err) {
    console.error("Redis set error:", err);
  }
}

async function getCache(key) {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (err) {
    console.error("Redis get error:", err);
    return null;
  }
}

async function clearCache(key) {
  try {
    await redis.del(key);
  } catch (err) {
    console.error("Redis clear error:", err);
  }
}

module.exports = { setCache, getCache, clearCache };
