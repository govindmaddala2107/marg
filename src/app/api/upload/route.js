import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3Client from "../../../../lib/s3Client";
// import s3Client from "@/lib/s3Client"; // this works if you have baseUrl set; else adjust relative path

export async function POST(request) {
  try {
    const body = await request.json();
    const { fileName, fileType, file } = body;

    const uploadParams = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: fileName,
      ContentType: fileType,
      Body: Buffer.from(file, "base64"), // handle base64-encoded content
    };

    const data = await s3Client.send(new PutObjectCommand(uploadParams));

    return Response.json({ message: "File uploaded successfully", data });
  } catch (error) {
    console.error("Upload error:", error);
    return Response.json({ error: "Error uploading file" }, { status: 500 });
  }
}
