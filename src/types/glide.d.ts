declare module "@glidejs/glide" {
  export default class Glide {
    constructor(selector: string | Element, options?: Record<string, unknown>);
    mount(): this;
    destroy(): void;
  }
}
