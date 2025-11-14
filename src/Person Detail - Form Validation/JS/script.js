var nameError = document.getElementById('name-error');
var passwordError = document.getElementById('password-error');
var emailError = document.getElementById('email-error');
var phonenumberError = document.getElementById('phone-error');
var websiteError = document.getElementById('website-error');
var DateOfBirthError = document.getElementById('DOB-error');
var PreferedContactTimeError = document.getElementById('contacttime-error');
var FavoriteColorError = document.getElementById('FavoriteColor-error');
var ageError = document.getElementById('Age-error');
var skilllevelError = document.getElementById('SkillLevel-error');
var GenderError = document.getElementById('Gender-error');
var CountryError = document.getElementById('Country-error');
var LanguageError = document.getElementById('Language-error');
var BioError = document.getElementById('Bio-error');
var SubmitError = document.getElementById('submit-error');

function validateName() {
    var name = document.getElementById('contact-name').value;

    if(name.length == 0) {
        nameError.innerHTML = 'Name is required';
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)) {
        nameError.innerHTML = 'Write full name';
        return false;

    }
    nameError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validatePassword() {
    var password = document.getElementById('contact-password').value;

    if (password.length == 0) {
        passwordError.innerHTML = 'Password is required';
        return false;
    }

    if (password.length !== 6) {
        passwordError.innerHTML = 'Password should be exactly 6 characters long';
        return false;
    }

    if (!password.match(/^[0-9a-zA-Z]+$/)) {
        passwordError.innerHTML = 'Password should contain only alphanumeric characters';
        return false;
    }

    passwordError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}
function validatePhone() {
    var phone = document.getElementById('contact-phone').value;

    if (phone.length == 0) {
        phonenumberError.innerHTML = 'Phone number is required';
        return false;
    }

    if (phone.length !== 10) {
        phonenumberError.innerHTML = 'Phone number should be exactly 10 digits';
        return false;
    }

    if (!phone.match(/^[0-9]{10}$/)) {
        phonenumberError.innerHTML = 'Phone number should contain only digits';
        return false;
    }

    phonenumberError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}
function validateWebsite() {
    var website = document.querySelector('input[name="website"]').value;
    var websiteError = document.getElementById('website-error');

    if (website.length == 0) {
        websiteError.innerHTML = 'Website/Portfolio URL is required';
        return false;
    }

    // Regular expression to validate a URL
    if (!website.match(/^(https?:\/\/)?([\w\d-]+\.)+[\w-]{2,4}(\/.*)?$/)) {
        websiteError.innerHTML = 'Enter a valid URL (e.g., https://example.com)';
        return false;
    }

    websiteError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}
function validateDOB() {
    var dob = document.getElementById('contact-dob').value;

    if (dob.length == 0) {
        DateOfBirthError.innerHTML = 'Date of Birth is required';
        return false;
    }

    // Check if the date is in the past
    var today = new Date();
    var birthDate = new Date(dob);
    if (birthDate >= today) {
        DateOfBirthError.innerHTML = 'Date of Birth must be in the past';
        return false;
    }

    DateOfBirthError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validatePreferredContactTime() {
    var contactTime = document.getElementById('contact-time').value;

    if (contactTime.length == 0) {
        PreferedContactTimeError.innerHTML = 'Preferred Contact Time is required';
        return false;
    }

    PreferedContactTimeError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateFavoriteColor() {
    var color = document.getElementById('favorite-color').value;

    if (color.length == 0) {
        FavoriteColorError.innerHTML = 'Favorite Color is required';
        return false;
    }

    FavoriteColorError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateAge() {
    var age = document.getElementById('contact-age').value;

    if (age.length == 0) {
        ageError.innerHTML = 'Age is required';
        return false;
    }

    if (!age.match(/^[0-9]+$/) || age < 0 || age > 120) {
        ageError.innerHTML = 'Enter a valid age (0-120)';
        return false;
    }

    ageError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateSkillLevel() {
    var skill = document.getElementById('skill-level').value;

    if (skill.length == 0) {
        skilllevelError.innerHTML = 'Skill Level is required';
        return false;
    }

    if (!skill.match(/^[0-9]+$/) || skill < 0 || skill > 10) {
        skilllevelError.innerHTML = 'Skill Level must be between 0 and 10';
        return false;
    }

    skilllevelError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateGender() {
    var gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        GenderError.innerHTML = 'Gender is required';
        return false;
    }

    GenderError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateInterests() {
    var interests = document.querySelectorAll('input[name="interests"]:checked');

    if (interests.length == 0) {
        document.getElementById('Interest-error').innerHTML = 'Select at least one interest';
        return false;
    }

    document.getElementById('Interest-error').innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}
function validateCountry() {
    var country = document.getElementById('country').value;

    if (country.length == 0) {
        CountryError.innerHTML = 'Country is required';
        return false;
    }

    CountryError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateLanguages() {
    var languages = document.querySelector('select[name="languages"]');
    var selectedLanguages = Array.from(languages.selectedOptions);

    if (selectedLanguages.length == 0) {
        LanguageError.innerHTML = 'Select at least one language';
        return false;
    }

    LanguageError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}
function validateBio() {
    var bio = document.getElementById('contact-Bio').value;
    var required = 30; // Minimum required characters
    var left = required - bio.length;

    if (bio.length == 0) {
        BioError.innerHTML = 'Bio is required';
        return false;
    }

    if (left > 0) {
        BioError.innerHTML = left + ' more characters required';
        return false;
    }

    BioError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}
function validateEmail() {
    var email = document.querySelector('input[name="email"]').value;

    if (email.length == 0) {
        emailError.innerHTML = 'Email is required';
        return false;
    }

    // Regular expression to validate email format
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        emailError.innerHTML = 'Enter a valid email address';
        return false;
    }

    emailError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}