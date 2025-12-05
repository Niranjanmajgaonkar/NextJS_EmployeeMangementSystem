import fs from "fs";
import path from "path";

export async function POST(req) {
  const formData = await req.formData();
  const file = formData.get("file");

  if (!file) {
    return Response.json({ error: "No file received" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = Date.now() + "-" + file.name;
  const uploadDir = path.join(process.cwd(), "public/images/user");
  const filePath = path.join(uploadDir, filename);

  // Create uploads folder if not exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  fs.writeFileSync(filePath, buffer);

  return Response.json({
    message: "Upload success",
    url: `${filename}`,
  });
}
