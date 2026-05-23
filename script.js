document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("bju-form");
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const ageInput = document.getElementById("age");
    const sexInput = document.getElementById("sex");
    const activityLevelInput = document.getElementById("activity");
    const goalInput = document.getElementById("goal");
    const resultDiv = document.getElementById("result");
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value);
        const age = parseInt(ageInput.value, 10);
        const sex = sexInput.value;
        const activityLevel = activityLevelInput.value;
        const goal = goalInput.value;
        let s = 5;
        if (sex === "female") {
            s = -161;
        }
        const bmr = 10 * weight + 6.25 * height - 5 * age + s;
        let activityMultiplier = 1.2;
        if (activityLevel === "1.55") {
            activityMultiplier = 1.55;
        } else if (activityLevel === "1.8") {
            activityMultiplier = 1.8;
        }
        let calories = bmr * activityMultiplier;
        if (goal === "lose") {
            calories -= 300;
        } else if (goal === "gain") {
            calories += 300;
        }
        const protein = weight * 2.0;
        const fat = weight * 1.05;
        const carbs = (calories - (protein * 4 + fat * 9)) / 4;
        resultDiv.innerHTML = `
            <h3>Ваш КБЖУ:</h3>
            <p>Белки: ${protein.toFixed(2)} г</p>
            <p>Жиры: ${fat.toFixed(2)} г</p>
            <p>Углеводы: ${carbs.toFixed(2)} г</p>
            <p>Калории: ${calories.toFixed(2)} ккал</p>
        `;
    });
});