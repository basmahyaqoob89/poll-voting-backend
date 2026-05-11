const nodemailer = require("nodemailer");
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(client);


const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
  "Access-Control-Allow-Methods": "POST,OPTIONS",
};

module.exports.handler = async (event) => {

  const method = event.requestContext?.http?.method || event.httpMethod;
  if (method === "OPTIONS") {
    return {
      statusCode: 200,
      headers: corsHeaders,
      body: "",
    };
  }

  try {
   
    if (!event.body) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ message: "Missing request body" }),
      };
    }

    const body = JSON.parse(event.body);
    const { email, pollId } = body;

    if (!email || !pollId) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ message: "Email and pollId are required" }),
      };
    }

   
    const result = await dynamo.send(
      new GetCommand({
        TableName: process.env.POLLS_TABLE,
        Key: { pollId },
      })
    );

    const poll = result.Item;

    if (!poll) {
      return {
        statusCode: 404,
        headers: corsHeaders,
        body: JSON.stringify({ message: "Poll not found" }),
      };
    }

    
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "465"),
      secure: true, 
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const resultsText = poll.options
      .map((opt) => `${opt.text} : ${opt.votes} votes`)
      .join("\n");

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: "📊 Poll Results: " + poll.question,
      text:
        `Question: ${poll.question}\n\n` +
        `Total Votes: ${poll.totalVotes}\n\n` +
        `Results:\n${resultsText}`,
    });

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        message: "Results sent successfully",
      }),
    };

  } catch (err) {
    console.error("Email Error:", err);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({
        message: "Failed to send email",
        error: err.message,
      }),
    };
  }
};