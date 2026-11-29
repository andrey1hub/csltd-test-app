import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms"

export class StaticComponentMethods {

  public static enableValidatorIfTouched(fn: ValidatorFn): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.touched) {
        return fn(control)
      } else {
        return null
      }
    }
  }

}
