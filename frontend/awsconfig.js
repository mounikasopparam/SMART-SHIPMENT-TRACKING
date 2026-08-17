const AWS = require('aws-sdk');

// AWS S3 Configuration
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'MOCK_ACCESS_KEY',
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'MOCK_SECRET_KEY',
  region: 'ap-south-1'
});

// Function to upload shipment documents/images to AWS S3
const uploadToS3 = (file) => {
  const params = {
    Bucket: process.env.S3_BUCKET_NAME || 'smart-shipment-bucket',
    Key: file.name,
    Body: file.data,
    ContentType: file.mimetype
  };
  return s3.upload(params).promise();
};

module.exports = { s3, uploadToS3 };