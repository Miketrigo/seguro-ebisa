import { MobileDeviceInsuranceFlow } from "./features/mobile-device-insurance/MobileDeviceInsuranceFlow";

const DEVICE_INSURANCE_PATH = "/seguro-dispositivo";

export default function App() {
  const path = window.location.pathname;

  if (path !== "/" && path !== DEVICE_INSURANCE_PATH) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#EEF3F8] px-4">
        <section className="w-full max-w-md rounded-2xl border border-[#D8DCE9] bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-[#0070E0]">eBisa +</p>
          <h1 className="mt-2 text-2xl font-bold text-[#1F2933]">Ruta no disponible</h1>
          <p className="mt-3 text-sm leading-6 text-[#5F6366]">
            Abre /seguro-dispositivo para ver el flujo de Seguro para Dispositivos Moviles.
          </p>
        </section>
      </main>
    );
  }

  return <MobileDeviceInsuranceFlow />;
}
