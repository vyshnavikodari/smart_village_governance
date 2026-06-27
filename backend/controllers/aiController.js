const axios = require('axios');

exports.getAIClassification = async (req, res) => {
    try {
        const { description } = req.body;

        // Sending description to the FastAPI service
        const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/analyze`, {
            text: description
        });

        res.status(200).json({
            success: true,
            data: aiResponse.data
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "AI Service Unreachable" });
    }
};