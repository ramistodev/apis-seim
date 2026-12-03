import { writeFile } from "node:fs/promises";
import maquinaJson from "./maquinas.json" with { type: "json" };

const archivoMaquina = new URL("./maquinas.json", import.meta.url);
export async function machineWrite(data) {
  await writeFile(archivoMaquina, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function observe(value, onChange) {
  if (!value || typeof value !== "object") return value;

  return new Proxy(value, {
    get: (target, key) => observe(target[key], onChange),
    set(target, key, newValue) {
      if (Object.is(target[key], newValue)) return true;
      target[key] = newValue;
      onChange();
      return true;
    },
    deleteProperty(target, key) {
      if (!Reflect.has(target, key)) return true;
      delete target[key];
      onChange();
      return true;
    },
  });
}

export class Machine {
  static machineJson = observe(maquinaJson, () => this.onMachineJsonChange());
  static pendingWrite = Promise.resolve();

  static onMachineJsonChange() {
    this.pendingWrite = this.pendingWrite
      .then(() => machineWrite(this.machineJson))
      .catch((error) => console.error("Error guardando maquinas.json:", error));
  }
}
