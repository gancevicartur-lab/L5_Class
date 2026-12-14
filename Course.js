export class Course {
  #title;
  #durationHours;
  #isCertified;
  #isDeleted = false;

  constructor(title = "Без названия", durationHours = 1, isCertified = false) {
    this.title = title;
    this.durationHours = durationHours;
    this.isCertified = isCertified;
  }

  get title() {
    if (this.#isDeleted) return undefined;
    return this.#title;
  }

  set title(value) {
    if (this.#isDeleted) return;
    if (typeof value !== "string" || value.trim() === "") {
      throw new TypeError("Название курса должно быть непустой строкой");
    }
    this.#title = value.trim();
  }

  get durationHours() {
    if (this.#isDeleted) return undefined;
    return this.#durationHours;
  }

  set durationHours(value) {
    if (this.#isDeleted) return;
    if (typeof value !== "number" || Number.isNaN(value) || value <= 0) {
      throw new TypeError("Длительность курса должна быть положительным числом");
    }
    this.#durationHours = value;
  }

  get isCertified() {
    if (this.#isDeleted) return undefined;
    return this.#isCertified;
  }

  set isCertified(value) {
    if (this.#isDeleted) return;
    if (typeof value !== "boolean") {
      throw new TypeError("Наличие сертификата должно быть булевым значением");
    }
    this.#isCertified = value;
  }

  #autoCertifyIfEligible() {
    if (this.#durationHours >= 40) {
      this.#isCertified = true;
    }
  }

  applyBonusHours(extraHours = 5) {
    if (this.#isDeleted) {
      console.warn("Экземпляр курса удалён");
      return;
    }
    if (typeof extraHours === "number" && extraHours > 0) {
      this.#durationHours += extraHours;
      this.#autoCertifyIfEligible();
    }
  }

  show() {
    if (this.#isDeleted) {
      console.log("Экземпляр Course удалён, данные недоступны.");
      return;
    }
    console.log({
      title: this.#title,
      durationHours: this.#durationHours,
      isCertified: this.#isCertified,
    });
  }

  copy() {
    if (this.#isDeleted) {
      return undefined;
    }
    return this;
  }

  delete() {
    this.#title = undefined;
    this.#durationHours = undefined;
    this.#isCertified = undefined;
    this.#isDeleted = true;

    for (const key of Object.getOwnPropertyNames(this)) {
      delete this[key];
    }
  }

  static clone(instance) {
    if (!(instance instanceof Course)) {
      throw new TypeError("Ожидается экземпляр класса Course");
    }
    return new Course(instance.title, instance.durationHours, instance.isCertified);
  }
}
