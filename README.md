# Тестовое на вакансию Frontend (React / Vue.js) Developer, UI Team

# Диаграмма состояний формы

https://excalidraw.com/#json=9KB7T3DuKQ0zBh3D_lx1T,pGa8iHX2cNhecDpNdzNXpQ

# Описание структуры проекта

src/
app/ - приложение
form/ - модуль (feature) формы
api/ - слой получения данных (инфраструктура)
model/ - поведение формы (state machine)
ui/ - UI формы
shared/ - все, что можно переиспользовать вне формы
ui/ - общие ui-компоненты (примитивы)

# Запуск проекта

pnpm dev - запуск в режиме разработки
pnm build - сборка для прода
pnm start - запуск сборки для проду
pnm typecheck - проверка типов ts
pnm format - форматирование с помощью prettier
pnm lint - ошибки линтера (eslint)
pnm storybook - запуск сторибука
pnm build-storybook - сборка сторибука

Чтобы собрать и запустить проект в режиме продакшена, достаточно выполнить команды pnpm build и pnpm start