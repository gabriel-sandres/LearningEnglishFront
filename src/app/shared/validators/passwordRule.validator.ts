import { ValidatorFn, AbstractControl, ValidationErrors } from "@angular/forms";

export function passwordRulesValidator(passwordControlName: string): ValidatorFn {
  return (form: AbstractControl): ValidationErrors | null => {
    const passwordControl = form.get(passwordControlName);
    const passwordValue: string = passwordControl?.value ?? "";

    if (!passwordControl) return null;

    const minLength = passwordValue.length >= 8;
    const hasUpperCase = /[A-Z]/.test(passwordValue);
    const hasLowerCase = /[a-z]/.test(passwordValue);
    const hasNumber = /[0-9]/.test(passwordValue);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(passwordValue);

    if (!minLength || !hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
      passwordControl.setErrors({
        ...passwordControl.errors,
        passwordRulesValidator: true
      });
      return { passwordRulesValidator: true };
    }

    // limpar erro se voltar a ser válido
    if (passwordControl.hasError('passwordRulesValidator')) {
      const updatedErrors = { ...passwordControl.errors };
      delete updatedErrors['passwordRulesValidator'];
      passwordControl.setErrors(Object.keys(updatedErrors).length ? updatedErrors : null);
    }

    return null;
  };
};
