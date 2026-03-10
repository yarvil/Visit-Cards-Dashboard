export default class Validator {
  static validateFormData(formData) {
    const errors = {};

    if (
      !formData.fullname ||
      formData.fullname.length < 2 ||
      !/^[a-zA-Zа-яА-ЯёЁїЇєЄіІґҐ\s'-]+$/.test(formData.fullname.trim())
    ) {
      errors.fullname =
        "ПІБ повинно містити щонайменше 2 символи і лише літери, пробіли, дефіси або апострофи.";
    }

    if (
      !formData.purpose ||
      formData.purpose.length < 2 ||
      formData.purpose.length > 100
    ) {
      errors.purpose = "Мета візиту повинна містити від 2 до 100 символів.";
    }

    if (
      formData.description &&
      (formData.description.length < 2 || formData.description.length > 500)
    ) {
      errors.description =
        "Опис візиту, повинен містити від 2 до 500 символів.";
    }

    if (formData.doctor === "cardiologist") {
      if (!formData.pressure) {
        errors.pressure = "Тиск обов’язковий.";
      } else {
        const pressureMatch = formData.pressure.match(/^(\d+)\/(\d+)$/);
        if (!pressureMatch) {
          errors.pressure =
            "Тиск повинен бути у форматі 'систолічний/діастолічний', наприклад, '120/80'.";
        } else {
          const systolic = parseInt(pressureMatch[1]);
          const diastolic = parseInt(pressureMatch[2]);
          const avgPressure = (systolic + diastolic) / 2;
          if (isNaN(avgPressure) || avgPressure < 50 || avgPressure > 160) {
            errors.pressure =
              "Середній тиск повинен бути числом від 50 до 160.";
          }
        }
      }

      const bmi = parseFloat(formData.bodyMassIndex);
      if (isNaN(bmi) || bmi < 10 || bmi > 50) {
        errors.bodyMassIndex =
          "Індекс маси тіла повинен бути числом від 10 до 50.";
      }

      if (
        !formData.heartDisease ||
        formData.heartDisease.length < 2 ||
        formData.heartDisease.length > 200
      ) {
        errors.heartDisease =
          "Перенесені захворювання повинні містити від 2 до 200 символів.";
      }
    }

    return errors;
  }
}
