import User from '../models/User.js'
import Interview from '../models/Interview.js'
import Question from '../models/Question.js'

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password')
    res.status(200).json({ success: true, users })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params
    const user = await User.findById(userId)
      .select('-password')
      .populate('interviewHistory')

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.status(200).json({ success: true, user })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const updateUserRole = async (req, res) => {
  try {
    const { userId } = req.params
    const { role } = req.body

    const validRoles = ['candidate', 'admin', 'interviewer']
    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: 'Invalid role' })
    }

    const user = await User.findByIdAndUpdate(userId, { role }, { new: true })
    res.status(200).json({ success: true, user })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const approveQuestion = async (req, res) => {
  try {
    const { questionId } = req.params

    const question = await Question.findByIdAndUpdate(
      questionId,
      { approvedBy: req.user.id },
      { new: true }
    )

    res.status(200).json({ success: true, question })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const deleteQuestion = async (req, res) => {
  try {
    const { questionId } = req.params

    await Question.findByIdAndUpdate(questionId, { isActive: false })

    res.status(200).json({ success: true, message: 'Question deleted' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalInterviews = await Interview.countDocuments()
    const totalQuestions = await Question.countDocuments()
    const activeUsers = await User.countDocuments({ lastLogin: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } })

    const avgScore = await Interview.aggregate([
      { $group: { _id: null, avgScore: { $avg: '$totalScore' } } }
    ])

    res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        totalInterviews,
        totalQuestions,
        activeUsers,
        averageScore: avgScore?.avgScore || 0
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
