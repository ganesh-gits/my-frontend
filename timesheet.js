let tasks = [];

    function addTask() {
      const name = document.getElementById("taskName").value.trim();
      const time = document.getElementById("taskTime").value;

      if (name === "" || time === "") {
        alert("Please enter both task name and time.");
        return;
      }

      const taskList = document.getElementById("taskList");

      if (taskList.getElementsByTagName("p").length > 0) {
        taskList.innerHTML = "";
      }

      const task = document.createElement("div");
      task.className = "task";

      task.innerHTML = `
        <span>${name}</span>
        <span class="task-time" data-time="${time}">${time}</span>
        <button class="delete-btn" onclick="deleteTask(this)">X</button>
      `;

      taskList.appendChild(task);

      tasks.push({ name: name, time: time, alerted: false });

      document.getElementById("taskName").value = "";
      document.getElementById("taskTime").value = "";
    }

    function deleteTask(button) {
      const taskElement = button.parentElement;
      const time = taskElement.querySelector(".task-time").dataset.time;
      const name = taskElement.querySelector("span").innerText;

      tasks = tasks.filter(t => !(t.name === name && t.time === time));
      taskElement.remove();

      if (tasks.length === 0) {
        document.getElementById("taskList").innerHTML = "<p>No tasks yet.</p>";
      }
    }

    function checkTaskTimes() {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);

      tasks.forEach(task => {
        if (task.time === currentTime && !task.alerted) {
          alert("Reminder: " + task.name);
          task.alerted = true;
        }
      });
    }
    setInterval(checkTaskTimes, 1000);

    function openModal() {
      document.getElementById("loginModal").style.display = "flex";
    }

    function closeModal() {
      document.getElementById("loginModal").style.display = "none";
    }

    function login() {
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      if (username && password) {
        alert("Logged in as " + username);
        closeModal();
      } else {
        alert("Please enter both username and password.");
      }
    }

    function signup() {
      alert("Signup feature coming soon!");
    }

    // Show Info function
    function showInfo(type) {
      const infoSection = document.getElementById("infoSection");
      let content = "";

      if (type === "exercise") {
        content = `
          <div class="info-box">
            <img src="download.jpeg" alt="Exercise">
            <img src="images.jpeg" alt="Exercise">
            <img src="images (1).jpeg" alt="Exercise">

          </div>`;
      } else if (type === "fun") {
        content = `
          <div class="info-box">
            <img src="images.png" alt="Fun Time">
            <img src="images (2).jpeg" alt="Fun Time">

            </div>`;
      } else if (type === "sleep") {
        content = `
          <div class="info-box">
            <img src="https://via.placeholder.com/400x200?text=Sleep+Alarm" alt="Sleep Alarm">
           </div>`;
      }

      infoSection.innerHTML = content;
    }