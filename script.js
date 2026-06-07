const actions = document.querySelector(".actions");
const update_Name = document.getElementById("updName");
const student_name = document.getElementById("stdName");
const student_status = document.getElementById("stdStatus");
const update_status = document.getElementById("updStatus");
const student_grade = document.getElementById("stdGrade");
const update_grade = document.getElementById("updGrade");
const student_info_section = document.querySelector(".stdInfo");
const toggleHighlightBtn = document.getElementById("toggle");
const selectorBtn = document.getElementById("selectorsBtn");
const selector_hints = document.querySelectorAll(".selector_hint");
const add_subject_button = document.getElementById("addSubBtn");
const input_subject = document.getElementById("subInput");
const subject_list = document.querySelector(".subjList");
const mood = document.getElementById("textValue");
const moodButtons = document.querySelectorAll(".moodBtn")
const subject = document.querySelectorAll(".subject_item")
const removeButton = document.querySelectorAll(".remove")


//updating student names
const sample_names = [
    "Amina Rahimi",
    "Farid Ahmad",
    "Laila Noor",
    "Sahar Omari"
];
let index = 0;
update_Name.addEventListener("click", function () {

    student_name.textContent = sample_names[index];
    index++;
    if (index >= sample_names.length) {
        index = 0;
    }

})


//updating grade
const sampleGrades = [10, 11, 12];
const sampleStatuses = [
    { label: "Ready to Learn", className: "status-active" },
    { label: "Reviewing Notes", className: "status-revising" },
    { label: "Project Updated", className: "status-updated" },
]
let gradeIndex = 0;
let statusIndex = 0;

update_grade.addEventListener("click", function () {
    student_grade.textContent = sampleGrades[gradeIndex];
    gradeIndex++;
    if (gradeIndex >= sampleGrades.length) {
        gradeIndex = 0;
    }

})

update_status.addEventListener("click", function () {
    const status = sampleStatuses[statusIndex]
    student_status.classList.remove(
        "status-active",
        "status-revising",
        "status-updated",
    );
    student_status.classList.add(status.className)
    student_status.textContent = status.label
    statusIndex = (statusIndex + 1) % (sampleStatuses.length)
})

toggleHighlightBtn.addEventListener("click", function () {
    student_info_section.classList.toggle("highlight");
});



//selector hints
selector_hints.forEach(element => {
    element.hidden = true;
});

selectorBtn.addEventListener("click", function () {
    const selector_hints = document.querySelectorAll(".selector_hint");
    if (selectorBtn.textContent === "Show Selectors") {
        selector_hints.forEach(element => {
            element.hidden = false;
        });
        selectorBtn.textContent = "Hide Selectors"
    }
    else {
        selector_hints.forEach(element => {
            element.hidden = true;
        });
        selectorBtn.textContent = "Show Selectors"
    }
})



//subject addition
add_subject_button.addEventListener("click", function () {
    let li = document.createElement("li");
    li.className = "subject_item";
    subject_list.appendChild(li);

    let span = document.createElement("span");
    span.textContent = input_subject.value;
    li.appendChild(span);

    let small = document.createElement("small");
    small.className = "selector_hint";
    span.appendChild(small);
    small.textContent = ".subject_item"
    small.hidden = true;

    let button = document.createElement("button");
    button.className = "remove";
    li.appendChild(button);
    button.textContent = "Remove";

    let smallRemove = document.createElement("small");
    smallRemove.className = "selector_hint";
    smallRemove.textContent = ".remove";
    button.append(smallRemove);
    smallRemove.hidden = true;

    button.addEventListener("click", function () {
        li.remove();
    });
})
//mood portion

moodButtons.forEach(button => {
    button.addEventListener("click", function () {
        mood.textContent = button.firstChild.textContent;
    })
})
moodButtons.forEach(button => {
    moodButtons[0].classList.add("mood_highlight");
    button.addEventListener("click", function () {

        moodButtons.forEach(btn => btn.classList.remove("mood_highlight"));
        button.classList.toggle("mood_highlight")
    })



})


//remove button
subject.forEach(button => {
    button.addEventListener("click", function () {
        button.closest("li").remove();
    });
});