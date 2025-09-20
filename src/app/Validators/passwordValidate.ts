import { AbstractControl, ValidationErrors } from "@angular/forms";

export function passwordValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    if (!password || !confirmPassword) {
        return null;
    }
    else if (password !== confirmPassword) {
        return { passwordMismatch: true };
    }

    return null;
}

// export function passwordValidator(control: AbstractControl): ValidationErrors | null {
//   const password = control.value;
//   const hasUpperCase = /[A-Z]/.test(password);
//   const hasLowerCase = /[a-z]/.test(password);
//   const hasNumber = /\d/.test(password);
//   const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
//   const isValid = hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && password.length >= 8;

//   return isValid ? null : { passwordStrength: true };
// }   