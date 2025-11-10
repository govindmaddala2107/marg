import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import s3Client from "../../../../lib/s3Client";
// import s3Client from "../../lib/s3Client";

export default async function handler(req, res) {
  const { fileName, fileType } = req.query;

  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET,
    Key: fileName,
    ContentType: fileType,
  });

  const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

  res.status(200).json({ uploadUrl });
}
