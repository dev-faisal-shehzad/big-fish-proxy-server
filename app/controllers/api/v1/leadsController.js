import axios from 'axios'

/**
 * @swagger
 * /api/v1/leads:
 *   get:
 *     tags: [Leads]
 *     summary: Get leads from Property Finder
 *     description: |
 *       Retrieves leads from Property Finder API with pagination and filtering options.
 *       Requires authentication token obtained from the /api/v1/auth/token endpoint.
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *           minimum: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: channel
 *         schema:
 *           type: string
 *           enum: [email, whatsapp]
 *         description: Filter leads by channel
 *       - in: query
 *         name: createdAtFrom
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Filter leads created from this date/time (ISO 8601 format)
 *         example: "2025-09-12T00:00:00Z"
 *     responses:
 *       '200':
 *         description: Successfully retrieved leads
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         description: Unique lead identifier
 *                       channel:
 *                         type: string
 *                         enum: [web, mobile, direct]
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     totalPages:
 *                       type: integer
 *                       description: Total number of pages
 *                     total:
 *                       type: integer
 *                       description: Total number of leads
 *                     page:
 *                       type: integer
 *                       description: Current page number
 *                     nextPage:
 *                       type: integer
 *                       nullable: true
 *                       description: Next page number (null if last page)
 *             example:
 *               data: [
 *                 {
 *                   id: "lead_123",
 *                   channel: "web",
 *                   createdAt: "2025-09-12T10:30:00Z"
 *                 }
 *               ]
 *               pagination: {
 *                 totalPages: 5,
 *                 total: 48,
 *                 page: 1,
 *                 nextPage: 2
 *               }
 *       '401':
 *         description: Unauthorized - Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             example:
 *               error: "Missing or invalid authorization token"
 *       '429':
 *         description: Rate limit exceeded
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             example:
 *               error: "Rate limit exceeded"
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
 *               error: "Server error while fetching leads"
 */
export const leads = async (req, res) => {
  try {
    const { page = 1, channel, createdAtFrom } = req.query
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization token' })
    }

    const params = {
      page,
      ...(channel && { channel }),
      ...(createdAtFrom && { createdAtFrom })
    }

    const response = await axios.get('https://atlas.propertyfinder.com/v1/leads', {
      params,
      headers: {
        Authorization: authHeader,
        Accept: 'application/json'
      }
    })

    const { data, pagination } = response.data

    res.status(200).json({
      data,
      pagination: {
        totalPages: pagination.totalPages,
        total: pagination.total,
        page: pagination.page,
        nextPage: pagination.nextPage
      }
    })
  } catch (error) {
    console.error('Leads fetch error:', error.response?.data || error.message)

    if (error.response?.status === 401) {
      res.status(401).json({ error: 'Invalid or expired token' })
    } else if (error.response?.status === 429) {
      res.status(429).json({ error: 'Rate limit exceeded' })
    } else {
      res.status(500).json({ error: 'Server error while fetching leads' })
    }
  }
}
