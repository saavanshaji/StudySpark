local validator = {}

function validator.is_valid_text(value)
  return type(value) == "string" and string.len(value) >= 10
end

function validator.is_valid_age(age)
  return type(age) == "number" and age >= 8
end

return validator
