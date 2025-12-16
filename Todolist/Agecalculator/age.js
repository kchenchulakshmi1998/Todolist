function getDOB() {
    let dob = document.getElementById("inputDob").value;
    let currentDate = document.getElementById("cdate").value;

    if (!dob || !currentDate) {
        document.getElementById("currentage").innerHTML = 
            "<span style='color:red;'>⚠ Please select both dates</span>";
        return;
    }

    let birthDate = new Date(dob);
    let today = new Date(currentDate);

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Fix negative days
    if (days < 0) {
        months--;
        let previousMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += previousMonth;
    }

    // Fix negative months
    if (months < 0) {
        years--;
        months += 12;
    }
}