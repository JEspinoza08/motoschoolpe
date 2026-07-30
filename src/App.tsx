import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import SiteLayout from "@/routes/_site";
import HomePage from "@/routes/_site.index";
import ClasesPage from "@/routes/_site.clases";
import ClaseDetalle from "@/routes/_site.clases.$slug";
import ContactoPage from "@/routes/_site.contacto";
import ExperienciasPage from "@/routes/_site.experiencias";
import ExperienciaDetalle from "@/routes/_site.experiencias.$slug";
import LoginPage from "@/routes/_site.login";
import MiCuentaPage from "@/routes/_site.mi-cuenta";
import MotosPage from "@/routes/_site.motos";
import MotoDetalle from "@/routes/_site.motos.$slug";
import NosotrosPage from "@/routes/_site.nosotros";
import RegistroPage from "@/routes/_site.registro";
import ReservarPage from "@/routes/_site.reservar";
import AdminLayout from "@/routes/admin";
import AdminHome from "@/routes/admin.index";
import AdminReservas from "@/routes/admin.reservas";
import AdminMotos from "@/routes/admin.motos";
import AdminClases from "@/routes/admin.clases";
import AdminClientes from "@/routes/admin.clientes";
import AdminOperations from "@/routes/admin.operations";
import AdminExperiencias from "@/routes/admin.experiencias";
import TerminosPage from "@/routes/_site.terminos";
import PrivacidadPage from "@/routes/_site.privacidad";
import EnviosPage from "@/routes/_site.envios";
import CambiosDevolucionesPage from "@/routes/_site.cambios-devoluciones";
import LibroReclamacionesPage from "@/routes/_site.libro-reclamaciones";
function NotFound(){return <Navigate to="/" replace/>}
export default function App(){return <AuthProvider><BrowserRouter><Routes>
<Route element={<SiteLayout/>}><Route index element={<HomePage/>}/><Route path="clases" element={<ClasesPage/>}/><Route path="clases/:slug" element={<ClaseDetalle/>}/><Route path="contacto" element={<ContactoPage/>}/><Route path="experiencias" element={<ExperienciasPage/>}/><Route path="experiencias/:slug" element={<ExperienciaDetalle/>}/><Route path="login" element={<LoginPage/>}/><Route path="mi-cuenta" element={<ProtectedRoute><MiCuentaPage/></ProtectedRoute>}/><Route path="motos" element={<MotosPage/>}/><Route path="motos/:slug" element={<MotoDetalle/>}/><Route path="nosotros" element={<NosotrosPage/>}/><Route path="registro" element={<RegistroPage/>}/><Route path="renta" element={<Navigate to="/motos" replace/>}/><Route path="reservar" element={<ProtectedRoute><ReservarPage/></ProtectedRoute>}/><Route path="terminos-y-condiciones" element={<TerminosPage/>}/><Route path="politica-de-privacidad" element={<PrivacidadPage/>}/><Route path="envios-y-entregas" element={<EnviosPage/>}/><Route path="cambios-y-devoluciones" element={<CambiosDevolucionesPage/>}/><Route path="libro-de-reclamaciones" element={<LibroReclamacionesPage/>}/></Route>
<Route path="admin" element={<ProtectedRoute admin><AdminLayout/></ProtectedRoute>}><Route index element={<AdminHome/>}/><Route path="reservas" element={<AdminReservas/>}/><Route path="operaciones" element={<AdminOperations/>}/><Route path="motos" element={<AdminMotos/>}/><Route path="clases" element={<AdminClases/>}/><Route path="clientes" element={<AdminClientes/>}/><Route path="experiencias" element={<AdminExperiencias/>}/></Route><Route path="*" element={<NotFound/>}/></Routes><Toaster theme="light" position="top-right" richColors/></BrowserRouter></AuthProvider>}
