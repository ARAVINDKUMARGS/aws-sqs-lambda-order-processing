export const handler = async (event) => {
  for (const record of event.Records) {
    console.log('Processing order:', record.body);
  }
  return { statusCode: 200, body: 'Orders processed' };
};
