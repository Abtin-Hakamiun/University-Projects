let habits = [];
let nextId = 1;

let dayLetters = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
let dayNames = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
let today = (new Date().getDay() + 1) % 7;

let form = document.getElementById("habit-form");
let input = document.getElementById("habit-input");
let errorText = document.getElementById("error-text");
let habitList = document.getElementById("habit-list");
let resetBtn = document.getElementById("reset-btn");

function toFa(number) {
  return number.toLocaleString("fa-IR");
}

function countDone(checks) {
  let count = 0;
  for (let i = 0; i < checks.length; i++) {
    if (checks[i] == true) {
      count++;
    }
  }
  return count;
}

function getPercent(checks) {
  return Math.round((countDone(checks) / 7) * 100);
}

function getStreak(checks) {
  let streak = 0;
  let best = 0;
  for (let i = 0; i < checks.length; i++) {
    if (checks[i] == true) {
      streak++;
      if (streak > best) {
        best = streak;
      }
    } else {
      streak = 0;
    }
  }
  return best;
}

function showDate() {
  let start = new Date();
  start.setDate(start.getDate() - today);
  let end = new Date(start);
  end.setDate(end.getDate() + 6);

  let options = { day: "numeric", month: "long" };
  document.getElementById("week-date").textContent =
    start.toLocaleDateString("fa-IR", options) + " تا " + end.toLocaleDateString("fa-IR", options);
}

function showStats() {
  let done = 0;
  let todayDone = 0;
  let best = 0;

  for (let i = 0; i < habits.length; i++) {
    done = done + countDone(habits[i].checks);

    if (habits[i].checks[today] == true) {
      todayDone++;
    }

    if (getStreak(habits[i].checks) > best) {
      best = getStreak(habits[i].checks);
    }
  }

  let total = habits.length * 7;
  let percent = 0;
  if (total > 0) {
    percent = Math.round((done / total) * 100);
  }

  document.getElementById("total-percent").textContent = toFa(percent) + "٪";
  document.getElementById("total-ticks").textContent = toFa(done) + " از " + toFa(total) + " تیک";
  document.getElementById("bar-fill").style.width = percent + "%";
  document.getElementById("best-streak").textContent = toFa(best);
  document.getElementById("today-count").textContent = toFa(todayDone) + " از " + toFa(habits.length);
  document.getElementById("today-text").textContent = dayNames[today];
}

function showHabits() {
  habitList.innerHTML = "";

  if (habits.length == 0) {
    habitList.innerHTML = '<p class="empty">هنوز عادتی اضافه نکردی.</p>';
    return;
  }

  for (let i = 0; i < habits.length; i++) {
    let habit = habits[i];
    let daysHtml = "";

    for (let j = 0; j < 7; j++) {
      let dayClass = "day";
      let stampClass = "stamp";

      if (j == today) {
        dayClass = "day today";
      }
      if (habit.checks[j] == true) {
        stampClass = "stamp done";
      }

      daysHtml += '<div class="' + dayClass + '">' +
        '<span>' + dayLetters[j] + '</span>' +
        '<button type="button" class="' + stampClass + '" aria-label="' + dayNames[j] + '" onclick="toggleDay(' + habit.id + ', ' + j + ')"></button>' +
        '</div>';
    }

    let div = document.createElement("div");
    div.className = "habit";
    div.innerHTML =
      '<div class="habit-top">' +
        '<div>' +
          '<h3></h3>' +
          '<p>' + toFa(countDone(habit.checks)) + ' از ۷ روز این هفته</p>' +
        '</div>' +
        '<div class="habit-side">' +
          '<span>' + toFa(getPercent(habit.checks)) + '٪</span>' +
          '<button type="button" class="delete-btn" onclick="deleteHabit(' + habit.id + ')">پاک کردن</button>' +
        '</div>' +
      '</div>' +
      '<div class="days">' + daysHtml + '</div>';

    div.querySelector("h3").textContent = habit.title;
    habitList.appendChild(div);
  }
}

function render() {
  showHabits();
  showStats();
}

function toggleDay(id, day) {
  for (let i = 0; i < habits.length; i++) {
    if (habits[i].id == id) {
      habits[i].checks[day] = !habits[i].checks[day];
    }
  }
  render();
}

function deleteHabit(id) {
  for (let i = 0; i < habits.length; i++) {
    if (habits[i].id == id) {
      habits.splice(i, 1);
      break;
    }
  }
  render();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let title = input.value.trim();

  if (title == "") {
    errorText.textContent = "اسم عادت رو بنویس.";
    return;
  }

  habits.push({
    id: nextId,
    title: title,
    checks: [false, false, false, false, false, false, false]
  });

  nextId++;
  input.value = "";
  errorText.textContent = "";
  render();
});

resetBtn.addEventListener("click", function () {
  if (confirm("تیک‌های این هفته پاک بشن؟")) {
    for (let i = 0; i < habits.length; i++) {
      habits[i].checks = [false, false, false, false, false, false, false];
    }
    render();
  }
});

showDate();
render();
