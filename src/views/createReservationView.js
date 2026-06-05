import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { createReservationController } from "@/controllers/create-reservation.controller";

export default function createReservationView() {
  const user = getSession();

  setTimeout(() => {
    createReservationController();
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p bg-slate-100 min-h-screen">

        <div class="mb-6">
          <h1 class="text-3xl font-bold text-slate-800">
            Nueva Reserva
          </h1>
          <p class="text-slate-500 mt-2">
            Completa el formulario para crear una nueva reserva
          </p>
        </div>

        <section class="bg-white p-6 rounded-lg shadow max-w-2xl">
          <form id="createReservationForm">
            
            <div class="mb-4">
              <label class="block text-slate-700 font-semibold mb-2">
                Espacio de Trabajo
              </label>
              <input
                type="text"
                name="workspace"
                placeholder="Ej: Sala A, Oficina B"
                class="w-full border border-slate-300 p-2 rounded focus:outline-none focus:border-blue-500"
                required
              >
            </div>

            <div class="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-slate-700 font-semibold mb-2">
                  Fecha
                </label>
                <input
                  type="date"
                  name="date"
                  class="w-full border border-slate-300 p-2 rounded focus:outline-none focus:border-blue-500"
                  required
                >
              </div>

              <div>
                <label class="block text-slate-700 font-semibold mb-2">
                  Motivo
                </label>
                <input
                  type="text"
                  name="reason"
                  placeholder="Ej: Reunión de equipo"
                  class="w-full border border-slate-300 p-2 rounded focus:outline-none focus:border-blue-500"
                  required
                >
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-slate-700 font-semibold mb-2">
                  Hora Inicio
                </label>
                <input
                  type="time"
                  name="startHour"
                  class="w-full border border-slate-300 p-2 rounded focus:outline-none focus:border-blue-500"
                  required
                >
              </div>

              <div>
                <label class="block text-slate-700 font-semibold mb-2">
                  Hora Fin
                </label>
                <input
                  type="time"
                  name="endHour"
                  class="w-full border border-slate-300 p-2 rounded focus:outline-none focus:border-blue-500"
                  required
                >
              </div>
            </div>

            <div class="flex gap-4">
              <button
                type="submit"
                class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition"
              >
                Crear Reserva
              </button>
              <button
                type="button"
                id="cancelBtn"
                class="flex-1 bg-slate-400 hover:bg-slate-500 text-white px-4 py-2 rounded font-semibold transition"
              >
                Cancelar
              </button>
            </div>
          </form>
        </section>

      </main>

    </div>
  `;
}
