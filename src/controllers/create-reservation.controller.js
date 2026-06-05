import { createReservation } from "@services/reservation.service";
import { getSession } from "@/utils";
import { navigateTo } from "@/router/router";

export const createReservationController = () => {
  const form = document.querySelector("#createReservationForm");
  const cancelBtn = document.querySelector("#cancelBtn");

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      navigateTo("/home");
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const user = getSession();
    
    const workspace = form.workspace.value.trim();
    const date = form.date.value;
    const reason = form.reason.value.trim();
    const startHour = form.startHour.value;
    const endHour = form.endHour.value;

    // Validar que la hora de inicio sea menor que la de fin
    if (startHour >= endHour) {
      alert("La hora de inicio debe ser menor que la hora de fin");
      return;
    }

    try {
      const newReservation = {
        userId: user.id,
        workspace,
        date,
        startHour,
        endHour,
        reason,
        status: "pending", // Las nuevas reservas comienzan como pendientes
      };

      await createReservation(newReservation);
      alert("Reserva creada exitosamente. Está pendiente de aprobación.");
      navigateTo("/home");
    } catch (error) {
      console.error("Error creating reservation:", error);
      alert("Error al crear la reserva");
    }
  });
};
