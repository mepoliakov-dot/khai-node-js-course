# Практикум з Git

## Де зберігається історія

| Система | Де доступні версії файлів |
| --- | --- |
| Локальна | На комп’ютері користувача |
| Централізована | На спільному сервері |
| Розподілена | У кожному повному клоні репозиторію |

Git належить до розподілених систем. Наприклад, історію комітів можна переглянути без підключення до GitHub.

## Перший коміт

У каталозі **git-lab-local** я ініціалізував репозиторій і створив README. Спочатку Git позначив файл як невідстежуваний (??). Після додавання до індексу файл отримав позначку A.

    git init -b main
    git status --short
    git add README
    git commit -m "Add README file"
    git log -1 --oneline

Результат перевірки історії — **d9ca6cf Add README file**.

## Перевірка клону

[Навчальний репозиторій](https://github.com/mepoliakov-dot/khai-node-js-course) клоновано в окремий каталог **khai-node-js-course**. У ньому команда git config --list показала, звідки Git отримує зміни для головної гілки.

    remote.origin.url=https://github.com/mepoliakov-dot/khai-node-js-course.git
    branch.main.remote=origin
    branch.main.merge=refs/heads/main
