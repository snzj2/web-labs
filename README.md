# Список дел — лабораторные работы 7–9 (вариант 4)
Развитие исходного трекера задач ЛР6: Vue 3, Vite, Vue Router, Pinia, SCSS.
## Запуск
```powershell
npm ci
npm run dev
```
Открыть адрес Vite (обычно http://localhost:5173). Отдельно запускать API не требуется: исходные данные в db.json, изменения в localStorage.
## Ветки
- feature/lab7 — SFC, props, slots, v-for, v-bind.
- feature/lab8 — ref/reactive/computed, v-model, события, форма, watch/onMounted.
- feature/lab9 — маршруты /, /catalog, /task/:id (также /item/:id), /collection, /checkout и 404, два Pinia store.
- main — последняя версия.
## Проверка
`npm run build` создаёт dist; `npm run preview` запускает предпросмотр. Для размещения SPA на HTTP-сервере нужны fallback-маршруты к index.html.
Каталог загружается из локального модуля; TasksStore — источник изменений; CatalogStore синхронизируется через подписку. Ключи: web-labs-tasks-v9, web-labs-active-project. При первом запуске ЛР9 доступны задачи из ЛР8, если они сохранены на том же origin.
