import axios from 'axios'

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
        'Authorization': authHeader,
        'Accept': 'application/json'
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
