const bcrypt = require('bcrypt');

const plainPassword = 'admin123'; // choose your own password here

bcrypt.hash(plainPassword, 10).then(hash => {
  console.log('Your hashed password:', hash);
});