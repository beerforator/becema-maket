# Бецема — первый прототип

Самостоятельный React/Vite-макет с двумя ракурсами грузовика и переходом
от чертежа к фотографии. Репозиторий: `beerforator/becema-maket`.

## GitHub Pages

Готовая сборка находится в `docs`, включая `index.html`, ресурсы,
изображения и `.nojekyll`. В этой папке нет исходников React.

В Settings → Pages выберите:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/docs**
- Нажмите **Save**.

Адрес после публикации: <https://beerforator.github.io/becema-maket/>.
Ракурс в профиль: <https://beerforator.github.io/becema-maket/?view=profile>.
Собственный GitHub Actions workflow не требуется.

## Обновление

```sh
npm ci
npm run build:pages
```

Команда собирает сайт для адреса `/becema-maket/` и проверяет наличие
ресурсов. Включите обновлённую папку `docs` вместе с изменениями исходников
в коммит и отправьте его в `main`.

Локальный просмотр готовой сборки: `npm run preview:pages`, затем откройте
<http://127.0.0.1:4189/becema-maket/>. Разработка: `npm run dev`.

Обычная команда `npm run build` сохраняет сборку для корня домена в `dist`.
Сборки `dist` и `docs` имеют разные базовые адреса; копировать `dist` в `docs`
без пересборки не нужно.
