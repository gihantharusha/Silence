const signUpValidate = (user) => {
  console.log(user.birthday);

  if (Object.values(user).some((value) => value === "")) {
    return {
      status: false,
      error: "Please fill the all fields!",
    };
  } else if (/\s/.test(user.userName)) {
    return {
      status: false,
      error: "User name has spaces!",
    };
  } else if (!/\d/.test(user.userName)) {
    return {
      status: false,
      error: "user name must contain at least one number!",
    };
  } else {
    return {
        status: true,
        
    }
  }
};

export default signUpValidate;
