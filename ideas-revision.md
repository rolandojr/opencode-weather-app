# Revisión Weather CLI

- [x] **Colores:** cyan (menú), amarillo (temp), verde/rojo (ok/error) vía `src/colors.ts` (ANSI, respeta `NO_COLOR`/`FORCE_COLOR`/TTY).
- [x] **AGENTS.md:** actualizado a la estructura post-refactor (ya no dice que es stub).
- [ ] **Ciudades:** geocoding solo trae 1 resultado; nombres ambiguos pueden fallar.
- [ ] **Tests:** no existen; conviene al menos probar storage y las APIs con mocks.
- [ ] **Binario:** compila bien; revisar que `./weather` guarde datos en `~/.config/weather-cli/`
- [ ] **7 day forecast** agrega la posibilidad de obtener el pronostico del clima para los proximos 7 dias.
- [ ] **Escalabilidad:** ¿qué tan fácil será expandir con nuevas funcionalidades?
- [ ] **Carga:** ¿hay estado de carga en las tareas asíncronas?