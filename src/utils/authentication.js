function authenticate(req, res, next) {
  const token = req.headers.authorization;
  const validToken = "my-secret-token"; // Replace with your actual token validation logic

  if (validToken) {
    next();
  } else {
    res.status(401).send("Unauthorized");
  }
}
// function or util should be exported using module.export in common JS module system
module.exports = authenticate;
