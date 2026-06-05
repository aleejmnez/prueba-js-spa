import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import NotFoundView from "@/views/notFoundView";
import manageReservationsView from "@/views/manageReservationsView";
import createReservationView from "@/views/createReservationView";
import { isAuthenticated, getSession } from "@/utils";

const routes = {
    "/": loginView,
    "/home": homeView,
    "/manage-reservations": manageReservationsView,
    "/create-reservation": createReservationView,
    "/notfound": NotFoundView,
};

// Definir permisos por ruta y rol
const routePermissions = {
    "/": ["guest"], // Accesible sin autenticación
    "/home": ["admin", "user"], // Accesible solo por usuarios autenticados
    "/manage-reservations": ["admin"], // Solo admins pueden gestionar reservas
    "/create-reservation": ["admin", "user"], // Ambos roles pueden crear reservas
    "/notfound": ["guest", "admin", "user"], // Accesible por todos
};

const hasPermission = (path, userRole) => {
    const allowedRoles = routePermissions[path];
    
    // Si la ruta no está definida, no tiene permisos
    if (!allowedRoles) return false;
    
    // Si la ruta permite "guest", cualquiera puede acceder
    if (allowedRoles.includes("guest")) return true;
    
    // Si requiere rol específico
    return userRole && allowedRoles.includes(userRole);
};

export const navigateTo = (path) => {
    history.pushState({}, "", path);
    router();
};

export const router = () => {
    const app = document.querySelector("#app");

    let path = window.location.pathname;
    const user = getSession();
    const userRole = user?.role || "guest";

    // Verificar si la ruta existe
    let view;
    if (routes[path]) {
        // Verificar permisos
        if (hasPermission(path, userRole)) {
            view = routes[path];
        } else {
            // Sin permisos: mostrar notfound
            view = NotFoundView;
        }
    } else {
        // Ruta no existe: mostrar notfound
        view = NotFoundView;
    }

    app.innerHTML = view();

    // Manejar el botón de ir al inicio en la página notfound
    const goHomeBtn = document.getElementById("goHome");
    if (goHomeBtn) {
        goHomeBtn.addEventListener("click", () => {
            navigateTo("/");
        });
    }
};

window.addEventListener("popstate", router);
