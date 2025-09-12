import axios from 'axios'

/**
 * @swagger
 * /api/v1/auth/token:
 *   post:
 *     tags: [Auth]
 *     summary: Get authentication token
 *     description: Exchange API key and secret for an access token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - apiKey
 *               - apiSecret
 *             properties:
 *               apiKey:
 *                 type: string
 *                 description: Your Property Finder API key
 *               apiSecret:
 *                 type: string
 *                 description: Your Property Finder API secret
 *     responses:
 *       '200':
 *         description: Successfully authenticated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   description: JWT token for API access
 *       '400':
 *         description: Missing required parameters
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             example:
 *               error: "Missing required parameters: apiKey and apiSecret are required"
 *       '401':
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             example:
 *               error: "Invalid credentials"
 *       '500':
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             example:
 *               error: "Server error during authentication"
 */
export const authToken = async (req, res) => {
  try {
    const { apiKey, apiSecret } = req.body

    if (!apiKey || !apiSecret) {
      return res.status(400).json({
        error: 'Missing required parameters: apiKey and apiSecret are required'
      })
    }

    const response = await axios.post('https://atlas.propertyfinder.com/v1/auth/token', { apiKey, apiSecret })

    if (response.data && response.data.accessToken) {
      res.status(200).json({
        accessToken: response.data.accessToken
      })
    } else {
      res.status(401).json({ error: 'Invalid credentials' })
    }
  } catch (error) {
    console.error('Authentication error:', error.response?.data || error.message)

    if (error.response?.status === 401) {
      res.status(401).json({ error: 'Invalid credentials' })
    } else {
      res.status(500).json({ error: 'Server error during authentication' })
    }
  }
}
