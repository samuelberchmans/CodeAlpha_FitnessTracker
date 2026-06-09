const totalWorkouts = document.getElementById('total-workouts');
const totalMinutes = document.getElementById('total-minutes');
const workoutList = document.getElementById('workout-list');
const fitnessForm = document.getElementById('fitness-form');
const exerciseInput = document.getElementById('exercise');
const durationInput = document.getElementById('duration');

// Preset dashboard sample activities to look complete out of the box
let workouts = [
  { id: 1, exercise: 'Morning Running', duration: 30 },
  { id: 2, exercise: 'Pushups & Core', duration: 15 }
];

// Handle adding a workout activity
function addWorkout(e) {
  e.preventDefault();

  const workout = {
    id: Math.floor(Math.random() * 100000000),
    exercise: exerciseInput.value,
    duration: parseInt(durationInput.value)
  };

  workouts.push(workout);
  addWorkoutDOM(workout);
  updateDashboardStats();

  // Reset fields cleanly
  exerciseInput.value = '';
  durationInput.value = '';
}

// Render workout element structure directly to UI
function addWorkoutDOM(workout) {
  const item = document.createElement('li');

  item.innerHTML = `
    <div>
      <span>🏃‍♂️ ${workout.exercise}</span>
    </div>
    <div>
      <span class="workout-duration">${workout.duration} mins</span>
      <button class="delete-btn" onclick="removeWorkout(${workout.id})">❌</button>
    </div>
  `;

  workoutList.appendChild(item);
}

// Calculate counters for metrics display
function updateDashboardStats() {
  const counts = workouts.length;
  const totalMins = workouts.reduce((total, workout) => total + workout.duration, 0);

  totalWorkouts.innerText = counts;
  totalMinutes.innerText = `${totalMins} mins`;
}

// Delete item function mapping target structure identifier
function removeWorkout(id) {
  workouts = workouts.filter(workout => workout.id !== id);
  initApp();
}

// Initial engine run execution map template
function initApp() {
  workoutList.innerHTML = '';
  workouts.forEach(addWorkoutDOM);
  updateDashboardStats();
}

initApp();
fitnessForm.addEventListener('submit', addWorkout);