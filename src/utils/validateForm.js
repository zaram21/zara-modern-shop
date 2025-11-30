const validateEmail = (email) => 
  /^\S+@\S+\.\S+$/.test(email)


const validateCardNumber = (number) =>
  /^[0-9]{16}$/.test(number)

export {validateCardNumber, validateEmail}