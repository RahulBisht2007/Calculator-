document.addEventListener('DOMContentLoaded', () => {
    const dobInput = document.getElementById('dob');
    const calculateBtn = document.getElementById('calculateBtn');
    const ageDisplay = document.getElementById('ageDisplay');
    const yearsSpan = document.getElementById('years');
    const monthsSpan = document.getElementById('months');
    const daysSpan = document.getElementById('days');
    const hoursSpan = document.getElementById('hours');
    const minutesSpan = document.getElementById('minutes');
    const secondsSpan = document.getElementById('seconds');
    const errorMsg = document.getElementById('errorMsg');

    let dobDate; // Variable to store the Date of Birth object
    let intervalId; // To store the interval ID for clearing

    // Function to update the age display
    function updateAge() {
        if (!dobDate) {
            return; // Don't proceed if dobDate is not set
        }

        const now = new Date();
        const diff = now.getTime() - dobDate.getTime(); // Difference in milliseconds

        // Handle future date input
        if (diff < 0) {
            errorMsg.textContent = "Date of Birth cannot be in the future!";
            errorMsg.style.display = 'block';
            clearInterval(intervalId); // Stop the updater
            ageDisplay.style.display = 'none'; // Hide age display
            return;
        } else {
            errorMsg.style.display = 'none'; // Hide error if valid
            ageDisplay.style.display = 'flex'; // Show age display
        }

        // Calculate years, months, days accurately
        let years = now.getFullYear() - dobDate.getFullYear();
        let months = now.getMonth() - dobDate.getMonth();
        let days = now.getDate() - dobDate.getDate();

        // Adjust months and years if current month/day is before DOB month/day
        if (days < 0) {
            months--;
            // Get days in previous month
            const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
            days = prevMonthLastDay + days; // Add negative days to previous month's total days
        }
        if (months < 0) {
            years--;
            months = 12 + months;
        }

        // Calculate hours, minutes, seconds from the remaining milliseconds for the current day
        // This part needs to be based on the exact time difference, not just date difference
        const msPerSecond = 1000;
        const msPerMinute = 60 * msPerSecond;
        const msPerHour = 60 * msPerMinute;
        const msPerDay = 24 * msPerHour;

        // Calculate the exact time difference for hours, minutes, seconds on the current day
        // This is tricky because the total difference is already used for Y, M, D.
        // A simpler approach for the HH:MM:SS part is to calculate it based on the *time* part of the current day.

        const tempDob = new Date(dobDate);
        tempDob.setFullYear(now.getFullYear(), now.getMonth(), now.getDate()); // Set DOB year/month/day to now to calculate time diff

        let totalSecondsRemaining;
        if (now.getTime() < tempDob.getTime()) { // If DOB time hasn't passed today yet
            tempDob.setDate(tempDob.getDate() - 1); // Use DOB from yesterday for time calc
            totalSecondsRemaining = Math.floor((now.getTime() - tempDob.getTime()) / msPerSecond);
        } else {
            totalSecondsRemaining = Math.floor((now.getTime() - tempDob.getTime()) / msPerSecond);
        }

        let hours = Math.floor(totalSecondsRemaining / 3600);
        let minutes = Math.floor((totalSecondsRemaining % 3600) / 60);
        let seconds = totalSecondsRemaining % 60;


        yearsSpan.textContent = years;
        monthsSpan.textContent = months;
        daysSpan.textContent = days;
        hoursSpan.textContent = hours;
        minutesSpan.textContent = minutes;
        secondsSpan.textContent = seconds;
    }

    // Event listener for the calculate button
    calculateBtn.addEventListener('click', () => {
        const dobValue = dobInput.value;

        if (dobValue) {
            dobDate = new Date(dobValue);
            
            // Clear any existing interval to prevent multiple updates running
            if (intervalId) {
                clearInterval(intervalId);
            }
            
            // Start updating the age every second
            updateAge(); // Initial update
            intervalId = setInterval(updateAge, 1000); // Update every second
        } else {
            errorMsg.textContent = "Please enter your Date of Birth!";
            errorMsg.style.display = 'block';
            ageDisplay.style.display = 'none';
            if (intervalId) {
                clearInterval(intervalId); // Stop if no DOB
            }
        }
    });

    // Optional: Add a subtle animation on load or when new data is displayed
    // This could be done by adding/removing classes to trigger CSS transitions
});