const QRCode = require("qrcode");

module.exports.handler = async (event) => {
  try {
    const pollId = event.pathParameters.id;

    
    const frontendUrl =
      process.env.FRONTEND_URL ||
      "http://poll-app-123.s3-website.eu-north-1.amazonaws.com";

    const voteUrl = `${frontendUrl}/?pollId=${pollId}&page=vote`;

    const qrImage = await QRCode.toDataURL(voteUrl);

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        pollId,
        qr: qrImage,
        url: voteUrl,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        message: err.message,
      }),
    };
  }
};