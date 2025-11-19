const { Validator } = require("node-input-validator");

const AccountSignUp = {
  email: "required|email",
  password: "required|string",
  fullname: "required|string",
};

const AccountLogin = {
  email: "required|email",
  password: "required|string",
};

const validate = (data, schema) => {
  let val = new Validator(data, schema); //  AccountSignup, req.body
  let err = val.check();

  if (!err) {
    throw {
      code: 400,
      error: val.errors,
    };
  }
};

module.exports = {
  AccountSignUp,
  AccountLogin,
  validate,
};
