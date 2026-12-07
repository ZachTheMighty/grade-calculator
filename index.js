const inputs = Array.from(document.querySelectorAll("input[type='text']"));
inputs.push(document.querySelector("select"));

const birdAudio = document.getElementById("birds");
const rainAudio = document.getElementById("rain");

inputs.forEach((input) => {
  input.addEventListener("focus", () => {
    birdAudio.pause();
    rainAudio.play();
  });
  input.addEventListener("blur", () => {
    rainAudio.pause();
    birdAudio.play();
  });
});

const form = document.querySelector("form");

const enteredStudents = [];

const showAllButton = document.createElement("button");
showAllButton.textContent = "Show All";
const showAllDiv = document.createElement("div");
showAllDiv.append(showAllButton);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const totalGrade =
    +form.first.value +
    +form.second.value +
    +form.final.value +
    +form.participation.value;

  const symbol = getGrade(totalGrade, form.absences.value);

  enteredStudents.push({
    name: form.fullName.value,
    first: +form.first.value,
    second: +form.second.value,
    final: +form.final.value,
    participation: +form.participation.value,
    deprived: form.absences.value === "<=7" ? "yes" : "no",
    grade: symbol,
    createdAt: new Date().toUTCString(),
  });

  const result = `${form.fullName.value}, Total = ${totalGrade}, Grade = ${symbol}`;

  let resultDiv = document.querySelector(".result");

  if (resultDiv) {
    resultDiv.textContent = result;
    if (symbol === "F") {
      resultDiv.classList.remove("fullMark");
      resultDiv.classList.add("fail");
      return;
    }
    if (symbol === "A") {
      resultDiv.classList.remove("fail");
      resultDiv.classList.add("fullMark");
      document.getElementById("applause").play();
      return;
    }
    resultDiv.classList.remove("fail");
    resultDiv.classList.remove("fullMark");
    return;
  }

  const resultHeader = document.createElement("h3");
  resultHeader.textContent = "Result:";

  resultDiv = document.createElement("div");
  resultDiv.textContent = result;
  resultDiv.classList.add("result");

  if (symbol === "F") {
    resultDiv.classList.remove("fullMark");
    resultDiv.classList.add("fail");
    document.body.append(resultHeader, resultDiv, showAllDiv);
    return;
  }
  if (symbol === "A") {
    resultDiv.classList.remove("fail");
    resultDiv.classList.add("fullMark");
    document.getElementById("applause").play();
    document.body.append(resultHeader, resultDiv, showAllDiv);
    return;
  }

  resultDiv.classList.remove("fail");
  resultDiv.classList.remove("fullMark");
  document.body.append(resultHeader, resultDiv, showAllDiv);
});

const getGrade = (totalGrade, numOfAbsences) => {
  if (numOfAbsences === ">=7" || (totalGrade >= 0 && totalGrade <= 49))
    return "F";

  if (totalGrade >= 50 && totalGrade <= 55) return "C-";
  if (totalGrade >= 56 && totalGrade <= 61) return "C";
  if (totalGrade >= 62 && totalGrade <= 72) return "B-";
  if (totalGrade >= 73 && totalGrade <= 90) return "B";
  if (totalGrade >= 91 && totalGrade <= 100) return "A";
  throw new Error("Please enter valid data");
};

inputs[0].addEventListener("input", (event) => {
  if (event.target.value.match(/^[a-zA-Z\s]+$/g)) {
    inputs[0].setCustomValidity("");
    return;
  }
  inputs[0].setCustomValidity("Please enter a valid name.");
});

[inputs[1], inputs[2]].forEach((input) =>
  input.addEventListener("input", (event) => {
    if (event.target.value >= 0 && event.target.value <= 20) {
      input.setCustomValidity("");
      return;
    }
    input.setCustomValidity("Please enter a valid number.");
  }),
);

inputs[3].addEventListener("input", (event) => {
  if (event.target.value >= 0 && event.target.value <= 50) {
    inputs[3].setCustomValidity("");
    return;
  }
  inputs[3].setCustomValidity("Please enter a valid number.");
});

showAllButton.addEventListener("click", () => {
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  const extraRow = document.createElement("tr");
  const columns = document.createElement("tr");

  const studentName = document.createElement("th");
  studentName.rowSpan = 2;
  studentName.textContent = "Student Name";

  const marks = document.createElement("th");
  marks.colSpan = 5;
  marks.textContent = "Marks";

  const first = document.createElement("th");
  first.textContent = "First";

  const second = document.createElement("th");
  second.textContent = "Second";

  const final = document.createElement("th");
  final.textContent = "Final";

  const participation = document.createElement("th");
  participation.textContent = "Participation";

  const absences = document.createElement("th");
  absences.textContent = "Absences (<7 times) yes/no";

  const grade = document.createElement("th");
  grade.rowSpan = 2;
  grade.textContent = "Grade";

  extraRow.append(studentName, marks, grade);

  columns.append(first, second, final, participation, absences);
  thead.append(extraRow, columns);

  enteredStudents.forEach((student) => {
    const row = document.createElement("tr");
    row.addEventListener("mouseenter", () => {
      const text = `The ${student.name} record was entered on ${student.createdAt}`;
      let record = document.querySelector("table + div");
      if (record) {
        record.textContent = text;
        return;
      }
      record = document.createElement("div");
      record.textContent = text;
      document.body.append(record);
    });
    Object.entries(student).forEach((value) => {
      if (value[0] === "createdAt") return;
      const cell = document.createElement("td");
      cell.textContent = value[1];
      row.append(cell);
    });
    tbody.append(row);
  });

  document.querySelector("table")?.remove();
  table.append(thead, tbody);
  document.body.append(table);
});
