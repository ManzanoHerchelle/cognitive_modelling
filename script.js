

function openRegistrationForm() {
    document.getElementById('registrationModal').style.display = 'block';
}

function closeRegistrationForm() {
    document.getElementById('registrationModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('registrationModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}



document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const fitnessLevel = document.getElementById('fitness-level').value;
    const interests = document.getElementById('interests').value;
    
  
    console.log({
        name: name,
        email: email,
        fitnessLevel: fitnessLevel,
        interests: interests
    });
    

    alert(`Welcome to FitVerse, ${name}!\n\nWe've received your registration. Check your email for early access updates.`);
    

    document.getElementById('registrationForm').reset();
    closeRegistrationForm();
});
