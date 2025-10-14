const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.status(200).json({ message: "hi this is to tell you u used get from server" });
})



module.exports = router;