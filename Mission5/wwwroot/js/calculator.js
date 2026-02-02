// document.getElementById("calculate").addEventListener("click", function(e) {
//     e.preventDefault(); // stops form from submitting
//    
//     const hoursInput = document.getElementById('hoursNeeded');
//     const costInput = document.getElementById('costPerHour');
//
//     const rate = parseFloat(costInput.value);
//     const hours = parseFloat(hoursInput.value);
//
//     // Validation
//     if (isNaN(hours) || hours <= 0) {
//         document.getElementById("totalCost").innerHTML = "Please Enter a positive number of hours";
//         return;
//     }
//    
//     const total = hours * rate;
//    
//     document.getElementById("totalCost").innerHTML = "$" + total.toFixed(2);
// })

document.addEventListener('DOMContentLoaded', function() {

    document.getElementById("calculate").addEventListener("click", function(e) {
        e.preventDefault(); // stops form from submitting

        const hoursInput = document.getElementById('hoursNeeded');
        const costInput = document.getElementById('costPerHour');
        
        const rate = parseFloat(costInput.value);
        const hours = parseFloat(hoursInput.value);

        // Clear previous errors
        document.getElementById('errorMessage').style.display = 'none';
        hoursInput.classList.remove('is-invalid');

        // Validation
        if (isNaN(hours) || hours <= 0) {
            document.getElementById('errorMessage').style.display = 'block';
            hoursInput.classList.add('is-invalid');
            return;
        }

        // Calculate total
        const total = hours * rate;

        // Display result & Show result box
        document.getElementById("totalCost").innerHTML = "$" + total.toFixed(2);
        document.getElementById("resultSection").style.display = 'block';
    });
});