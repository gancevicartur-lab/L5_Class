import { Course } from "./Course.js";

export class OnlineCourse extends Course {
  #platform;
  #isDeleted = false;

  constructor(title, durationHours, isCertified, platform = "Stepik") {
    super(title, durationHours, isCertified);
    this.platform = platform;
  }

  get platform() {
    if (this.#isDeleted) return undefined;
    return this.#platform;
  }

  set platform(value) {
    if (this.#isDeleted) return;
    if (typeof value !== "string" || value.trim() === "") {
      throw new TypeError("Платформа онлайн-курса должна быть непустой строкой");
    }
    this.#platform = value.trim();
  }

  #autoCertifyIfEligible() {
    return undefined;
  }

  show() {
    if (this.#isDeleted) {
      console.log("Экземпляр OnlineCourse удалён, данные недоступны.");
      return;
    }
    console.log({
      title: this.title,
      durationHours: this.durationHours,
      isCertified: this.isCertified,
      platform: this.#platform,
    });
  }

  copy() {
    if (this.#isDeleted) {
      return undefined;
    }
    return this;
  }

  delete() {
    super.delete();
    this.#platform = undefined;
    this.#isDeleted = true;

    for (const key of Object.getOwnPropertyNames(this)) {
      delete this[key];
    }
  }

  static clone(instance) {
    if (!(instance instanceof OnlineCourse)) {
      throw new TypeError("Ожидается экземпляр класса OnlineCourse");
    }
    return new OnlineCourse(
      instance.title,
      instance.durationHours,
      instance.isCertified,
      instance.platform
    );
  }
}
