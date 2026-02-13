import express from "express";
import {
  addHotel,
  getHotel,
  getHotelById,
  getHotelByQuery,
} from "../Controller/HotelController.js";
import cloudinary from "cloudinary";
import multer from "multer";
const hotelRoute = express.Router();

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({ storage: multer.memoryStorage() });

hotelRoute.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const result = await cloudinary.v2.uploader.upload(base64, {
      folder: "oyo-rooms",
    });

    res.json({ url: result.secure_url });
  } catch (error) {
    console.error("Cloudinary error:", error);
    res.status(500).json({ error: "Upload failed" });
  }
});

hotelRoute.get("/", (req, res) => {
  res.send({
    filterType: ["facility", "city", "address", "hotelName", "rating", "page"],
  });
});
hotelRoute.post("/addhotel", addHotel);
hotelRoute.get("/gethotels", getHotel);
hotelRoute.get("/gethotels/:id", getHotelById);

// route.get("/gethotels/:query" ,getHotelByQuery)

export default hotelRoute;
