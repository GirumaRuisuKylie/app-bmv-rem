import { Routes } from "@angular/router";
export const AUTH_ROUTES: Routes = [
    {
        path: "login-empresa",
        loadComponent: () =>
            import("./pages/empresa-login/empresa-login")
                .then(m => m.EmpresaLogin),
    },
    {
        path: "login-profesional",
        loadComponent: () =>
            import("./pages/profesional-login/profesional-login")
                .then(m => m.ProfesionalLogin),
    },
    {
    path: "profesional-registro",
    loadComponent: () =>
      import("./pages/profesional-registro/profesional-registro")
        .then((m) => m.RegistroProfesionalComponent), 
  },
    { path: "", pathMatch: "full", redirectTo: "login-empresa" },
];