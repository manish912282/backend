const create = (req, res) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);

  res.status(200).json({
    message: "File uploaded successfully"
  });
};

module.exports = { create };