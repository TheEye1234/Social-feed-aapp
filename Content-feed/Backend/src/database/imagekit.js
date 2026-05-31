import ImageKit from "@imagekit/nodejs";

import dotenv from 'dotenv'
dotenv.config()

const imgkit = new ImageKit({ privateKey: process.env.IMAGEKIT_PRIVATE })

async function uploadfile(buffer) {
  const result = await imgkit.files.upload({
    file: buffer.toString("base64"),
    fileName: "image.jpg"
  })
  return result
}
export default uploadfile