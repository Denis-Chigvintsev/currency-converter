const express = require('express');
const converter = require('currency-exchanger-js');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());

app.get(`/api/:cur1/:cur2`, (req, res) => {
  const { cur1, cur2 } = req.params;
  converter.convert(1, cur1, cur2).then((data) => {
    res.send({ cur1, cur2, data: data });
    console.log({ cur1, cur2, data: data });
  });
});
app.listen(process.env.PORT);
