// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// const userSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   portfolio: { type: mongoose.Schema.Types.ObjectId, ref: 'Portfolio' },
// }, { timestamps: true });

// userSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// userSchema.methods.comparePassword = async function (candidatePassword) {
//   return bcrypt.compare(candidatePassword, this.password);
// };

// // Generate JWT token for the user
// userSchema.methods.generateAuthToken = function () {
//   const token = jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
//     expiresIn: '1h', // Token expires in 1 hour
//   });
//   return token;
// };

// // Static method to verify JWT token
// userSchema.statics.verifyAuthToken = function (token) {
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     return decoded;
//   } catch (err) {
//     throw Object.assign(new Error(INVALID_CREDENTIALS), { status: UNAUTHORIZED });
//   }
// };

// module.exports = mongoose.model('User', userSchema);