async function loadData(url) {
  const result = {
    data: [],
    isLoading: true,
    error: null
  };

  try {
    const https = require('https');
    const data = await new Promise((resolve, reject) => {
      https.get(url, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            resolve(JSON.parse(body));
          } catch (e) {
            reject(e);
          }
        });
      }).on('error', reject);
    });

    result.data = data;
  } catch (error) {
    result.error = error;
  } finally {
    result.isLoading = false;
  }

  return result;
}

module.exports = loadData;
