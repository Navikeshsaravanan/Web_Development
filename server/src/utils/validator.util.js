const userValidate = (req, res, next) => {
  const { username, password, confirmPassword } = req.body || {};
  const errors = [];

  if (typeof username !== 'string' || username.trim().length < 3 || username.trim().length > 20) {
    errors.push('Username must be between 3 and 20 characters.');
  } else if (!/^[A-Za-z0-9_]+$/.test(username.trim())) {
    errors.push('Username can only contain letters, numbers, and underscores.');
  }

  if (typeof password !== 'string' || password.length < 8) {
    errors.push('Password must be at least 8 characters long.');
  }
  if (!/[A-Z]/.test(password || '')) {
    errors.push('Password must include at least one uppercase letter.');
  }
  if (!/[a-z]/.test(password || '')) {
    errors.push('Password must include at least one lowercase letter.');
  }
  if (!/[0-9]/.test(password || '')) {
    errors.push('Password must include at least one number.');
  }
  if (!/[^A-Za-z0-9]/.test(password || '')) {
    errors.push('Password must include at least one special character.');
  }
  if (typeof confirmPassword !== 'string' || password !== confirmPassword) {
    errors.push('Passwords do not match.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  return next();
};

export default userValidate;
