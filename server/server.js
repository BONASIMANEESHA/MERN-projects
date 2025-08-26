app.get('/get-users', authenticateToken, async (req, res) => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ status: 'error', error: 'Unauthorized' });
    }
  
    const users = await User.find(); // Assuming you have a User model
    res.json({ status: 'ok', users });
  });
  
  // Middleware to authenticate the token
  function authenticateToken(req, res, next) {
    const token = req.headers['authorization'] && req.headers['authorization'].split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access denied' });
  
    jwt.verify(token, process.env.TOKEN_SECRET, (err, user) => {
      if (err) return res.status(403).json({ error: 'Invalid token' });
      req.user = user;
      next();
    });
  }
  