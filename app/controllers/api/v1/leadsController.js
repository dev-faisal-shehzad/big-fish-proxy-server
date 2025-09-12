export const leads = async (req, res) => {
  try {
    res.status(200).json({ message: 'Leads' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
}
