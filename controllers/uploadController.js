import cloudinary from '../config/cloudinary.js';

export const uploadProfilePicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload an image'
            });
        }

        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    folder: 'personal-finance-profiles',
                    resource_type: 'image'
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            ).end(req.file.buffer);
        });

        res.status(200).json({
            success: true,
            message: 'Profile picture uploaded successfully',
            imageUrl: result.secure_url
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};