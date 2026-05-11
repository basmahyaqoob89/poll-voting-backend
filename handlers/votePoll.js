const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  GetCommand,
  UpdateCommand,
} = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(client);

module.exports.handler = async (event) => {
  try {
    const pollId = event.pathParameters.id;
    const { option } = JSON.parse(event.body);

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
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ message: "Poll not found" }),
      };
    }


    if (!option) {
      return {
        statusCode: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ message: "Option is required" }),
      };
    }

    const exists = poll.options.some((o) => o.text === option);

    if (!exists) {
      return {
        statusCode: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ message: "Invalid option" }),
      };
    }

    const updatedOptions = poll.options.map((o) =>
      o.text === option ? { ...o, votes: o.votes + 1 } : o
    );

    const totalVotes = (poll.totalVotes || 0) + 1;

    await dynamo.send(
      new UpdateCommand({
        TableName: process.env.POLLS_TABLE,
        Key: { pollId },
        UpdateExpression: "SET options = :o, totalVotes = :t",
        ExpressionAttributeValues: {
          ":o": updatedOptions,
          ":t": totalVotes,
        },
      })
    );

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ message: "Vote submitted" }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ message: err.message }),
    };
  }
};