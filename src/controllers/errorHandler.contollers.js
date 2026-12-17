export default (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  console.error(err.message);
  res.status(500).send({ msg: "Something went wrong" });
};


// export default (err, req, res, next) => {
//     console.error(err.message);
//     res.status(500).send({ msg: "Something went wrong" });
// }