const { Validator } = require("node-input-validator");

const BlogPost = {
  title: "required|string",
  content: "required|string",
};

const BlogUpdate = {
  title: "string",
  content: "string",
};

const validate = (data, schema) => {
  let val = new Validator(data, schema);
  let err = val.check();

  if (!err) {
    throw {
      code: 400,
      error: val.errors,
    };
  }
};

module.exports = {
  BlogPost,
  BlogUpdate,
  validate,
};
