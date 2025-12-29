let tasks = ["Buy groceries", "Clean room", "Finish assignment"];

function showTasks(tasks) {
  if (tasks.length === 0) {
    console.log("No tasks found.");
  } else {
    console.log("Your Tasks:");
    tasks.forEach((task, index) => {
      console.log(`${index + 1}. ${task}`);
    });
  }
}

showTasks(tasks);
