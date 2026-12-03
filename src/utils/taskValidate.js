const taskValidate = (task) => {
  if (task.title === "" || task.content === "") {
    return {
      status: false,
      error: "Please fill the all fields!",
    };
  } else {
    return {
      status: true,
    };
  }
};

export default taskValidate;
