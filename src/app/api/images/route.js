import { ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import s3Client from "../../../../lib/s3Client";
// import s3Client from "@/lib/s3Client";

export async function GET() {
  try {
    const command = new ListObjectsV2Command({
      Bucket: process.env.AWS_S3_BUCKET,
    });

    const data = await s3Client.send(command);

    const images = await Promise.all(
      (data.Contents || []).map(async (obj) => {
        const signedUrl = await getSignedUrl(
          s3Client,
          new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET,
            Key: obj.Key,
          }),
          { expiresIn: 3600 } // 1 hour
        );

        return { key: obj.Key, url: signedUrl };
      })
    );

    return Response.json({ images });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to list images" }, { status: 500 });
  }
}
