import axios from 'axios'

export const authToken = async (req, res) => {
  try {
    const { apiKey, apiSecret } = req.body
    
    if (!apiKey || !apiSecret) {
      return res.status(400).json({ 
        error: 'Missing required parameters: apiKey and apiSecret are required'
      })
    }

    const response = await axios.post('https://atlas.propertyfinder.com/v1/auth/token', {apiKey, apiSecret})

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
