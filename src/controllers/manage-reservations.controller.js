import ReservationCard from "@components/ReservationCard";
import { getReservations, updateReservation, deleteReservation } from "@services/reservation.service";

export const manageReservationsController = async () => {
  const allContainer = document.querySelector("#allReservationsContainer");
  const pendingContainer = document.querySelector("#pendingReservationsContainer");

  const loadReservations = async () => {
    try {
      const reservations = await getReservations();

      // Separar reservas pendientes de las aprobadas/rechazadas
      const pendingReservations = reservations.filter(r => r.status === "pending");
      const allReservations = reservations;

      // Renderizar reservas pendientes
      pendingContainer.innerHTML = pendingReservations?.length
        ? pendingReservations
            .map((reservation) => AdminReservationCard(reservation, loadReservations))
            .join("")
        : `
          <div class="w-full text-center py-8 col-span-3">
            <p class="text-slate-500">
              No hay reservas pendientes
            </p>
          </div>
        `;

      // Renderizar todas las reservas
      allContainer.innerHTML = allReservations?.length
        ? allReservations
            .map((reservation) => AdminReservationCard(reservation, loadReservations))
            .join("")
        : `
          <div class="w-full text-center py-8 col-span-3">
            <p class="text-slate-500">
              No hay reservas disponibles
            </p>
          </div>
        `;

      // Agregar event listeners a los botones
      // Agregar event listeners a los botones
      document.querySelectorAll(".approve-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
          const reservationId = btn.dataset.id;
          await approveReservation(reservationId, loadReservations);
        });
      });

      document.querySelectorAll(".reject-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
          const reservationId = btn.dataset.id;
          await rejectReservation(reservationId, loadReservations);
        });
      });

      document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
          const reservationId = btn.dataset.id;
          await removeReservation(reservationId, loadReservations);
        });
      });
    } catch (error) {
      console.error("Error loading reservations:", error);
      allContainer.innerHTML = `
        <div class="w-full text-center py-8 col-span-3">
          <p class="text-red-500">Error al cargar las reservas</p>
        </div>
      `;
    }
  };

  await loadReservations();
};

async function approveReservation(id, callback) {
  try {
    await updateReservation(id, { status: "approved" });
    alert("Reserva aprobada exitosamente");
    await callback();
  } catch (error) {
    console.error("Error approving reservation:", error);
    alert("Error al aprobar la reserva");
  }
}

async function rejectReservation(id, callback) {
  try {
    await updateReservation(id, { status: "rejected" });
    alert("Reserva rechazada exitosamente");
    await callback();
  } catch (error) {
    console.error("Error rejecting reservation:", error);
    alert("Error al rechazar la reserva");
  }
}

async function removeReservation(id, callback) {
  if (confirm("¿Deseas eliminar esta reserva?")) {
    try {
      await deleteReservation(id);
      alert("Reserva eliminada exitosamente");
      await callback();
    } catch (error) {
      console.error("Error deleting reservation:", error);
      alert("Error al eliminar la reserva");
    }
  }
}

function AdminReservationCard(reservation, callback) {
  const { id, workspace, date, startHour, endHour, reason, status } = reservation;
  
  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800"
  };

  return `
    <article class="border border-slate-200 rounded-lg p-4 hover:shadow-md transition">
      <div class="flex justify-between items-start mb-3">
        <h3 class="font-bold text-lg">${workspace}</h3>
        <span class="px-2 py-1 rounded text-xs font-semibold ${statusColors[status] || 'bg-gray-100'}">
          ${status}
        </span>
      </div>

      <div class="space-y-2 text-sm text-slate-600 mb-4">
        <p><span class="font-semibold">Fecha:</span> ${date}</p>
        <p><span class="font-semibold">Horario:</span> ${startHour} - ${endHour}</p>
        <p><span class="font-semibold">Motivo:</span> ${reason}</p>
      </div>

      <div class="flex gap-2">
        ${status === "pending" ? `
          <button
            class="flex-1 approve-btn bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm transition"
            data-id="${id}"
          >
            Aprobar
          </button>
          <button
            class="flex-1 reject-btn bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm transition"
            data-id="${id}"
          >
            Rechazar
          </button>
        ` : `
          <button
            class="flex-1 delete-btn bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded text-sm transition"
            data-id="${id}"
          >
            Eliminar
          </button>
        `}
      </div>
    </article>
  `;
}
