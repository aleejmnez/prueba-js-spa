import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { manageReservationsController } from "@/controllers/manage-reservations.controller";

export default function manageReservationsView() {
  const user = getSession();

  setTimeout(() => {
    manageReservationsController();
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p bg-slate-100 min-h-screen">

        <div class="mb-6">
          <h1 class="text-3xl font-bold text-slate-800">
            Gestionar Reservas
          </h1>
          <p class="text-slate-500 mt-2">
            Panel administrativo para controlar todas las reservas del sistema
          </p>
        </div>

        <section class="bg-white p-6 rounded-lg shadow mb-6">
          <h2 class="text-xl font-bold mb-4">Reservas Pendientes</h2>
          
          <div
            id="pendingReservationsContainer"
            class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            <div class="w-full text-center py-8 col-span-3">
              <p class="text-slate-500">Cargando reservas pendientes...</p>
            </div>
          </div>
        </section>

        <section class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-xl font-bold mb-4">Todas las Reservas</h2>
          
          <div
            id="allReservationsContainer"
            class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            <div class="w-full text-center py-8 col-span-3">
              <p class="text-slate-500">Cargando todas las reservas...</p>
            </div>
          </div>
        </section>

      </main>

    </div>
  `;
}
