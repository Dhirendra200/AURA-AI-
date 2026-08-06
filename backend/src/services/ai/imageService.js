import axios from "axios";

export const downloadImage = async (imageUrl) => {

    const response = await axios.get(imageUrl, {
        responseType: "arraybuffer",
    });

    return {

        mimeType: response.headers["content-type"],

        data: Buffer.from(response.data).toString("base64"),

    };

};