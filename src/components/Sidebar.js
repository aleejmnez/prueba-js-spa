import { removeSession, getSession } from "@/utils";
import { navigateTo } from "@/router/router";

export default function Sidebar() {
  const user = getSession();

  setTimeout(() => {
    document
      .querySelector("#logoutBtn")
      ?.addEventListener("click", () => {
        removeSession();
        navigateTo("/");
      });

    // Agregar evento a enlace de gestionar reservas
    const manageLink = document.querySelector("#manageReservationsLink");
    if (manageLink) {
      manageLink.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo("/manage-reservations");
      });
    }

    // Agregar evento a enlace de crear reserva
    const createLink = document.querySelector("#createReservationLink");
    if (createLink) {
      createLink.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo("/create-reservation");
      });
    }
  });

  return `
    <aside
      class="w-64 bg-slate-900 text-white h-screen p-5"
    >
      <h2 class="text-2xl font-bold mb-8">
        SPA Base
      </h2>

      <nav class="flex flex-col gap-4">

        <a href="/home" class="px-3 py-1 bg-gray-500 rounded-xl" data-link>
          Home
        </a>

        ${
          user?.role === "admin"
            ? `
              <a 
                href="/manage-reservations" 
                id="manageReservationsLink"
                class="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer transition text-sm" 
              >
                Gestionar Reservas
              </a>
            `
            : `
              <a 
                href="/create-reservation" 
                id="createReservationLink"
                class="px-3 py-1 bg-green-600 hover:bg-green-700 rounded-xl cursor-pointer transition text-sm" 
              >
                Nueva Reserva
              </a>
            `
        }

        <button
          id="logoutBtn"
          class="text-left cursor-pointer text-red-400 hover:text-white hover:bg-red-400 px-3 py-1 rounded-xl"
        >
          Cerrar sesión
        </button>

      </nav>

    </aside>
  `;
}