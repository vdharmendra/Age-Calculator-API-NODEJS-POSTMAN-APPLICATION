// age.js

function calculateAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();

    if (birthDate > today) {
        return { error: "Date of birth cannot be in the future" };
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust days
    if (days < 0) {
        months--;
        const prevMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();
        days += prevMonth;
    }

    // Adjust months
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}

module.exports = {
    calculateAge
};