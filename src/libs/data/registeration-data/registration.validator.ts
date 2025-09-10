import {AbstractControl} from '@angular/forms';

export class CustomValidators {

  static mobileNumber(ac: AbstractControl): any {
    const regex = new RegExp(/^09[0-9]*$/);
    return !ac.value || (regex.test(ac.value) && ac.value.length == 11) ? null : { mobileNumber: true };
  }

  static nationalCode(ac: AbstractControl<string>) {
    if (!ac.value) return null;
    if (!/^\d{10}$/.test(ac.value)) {
      return { nationalCode: true };
    }
    const check = +ac.value[9];
    const sum =
      ac.value
        .split('')
        .slice(0, 9)
        .reduce((acc, x, i) => acc + +x * (10 - i), 0) % 11;

    const isValid = sum < 2 ? check === sum : check + sum === 11;

    return isValid ? null : { nationalCode: true };
  }

  static latinLetters(ac: AbstractControl): any {
    const regex = new RegExp(/^[a-zA-Z'\s]*$/);
    return !ac.value || regex.test(ac.value) ? null : { latinLetters: true };
  }


}
