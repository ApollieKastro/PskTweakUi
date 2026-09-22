<div align="center">

# 🎨 PskTweakUi

**Юзерскрипт, который делает интерфейс студенческого портала [system.fgoupsk.ru](https://system.fgoupsk.ru/student/) лучше**

Современный редизайн с акцентом на тёмную тему, календарь расписания и удобную навигацию.

![Version](https://img.shields.io/badge/version-2.1.5-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-GPL--3.0-green?style=for-the-badge)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Firefox%20%7C%20Safari%20%7C%20Edge-lightgrey?style=for-the-badge)
![Userscript](https://img.shields.io/badge/userscript-Tampermonkey%20%7C%20Violentmonkey-red?style=for-the-badge)

</div>

---

## ✨ Возможности

| | Функция | Описание |
|---|---|---|
| 🌗 | **Темы оформления** | Светлая, тёмная и системная — переключаются в меню ⚙️, выбор запоминается |
| 📅 | **Календарь** | Быстрый выбор даты расписания кликом по календарю |
| ⏩ | **Навигация по дням** | Кнопки «◀ День / Сегодня / День ▶» — листайте расписание без перезагрузок |
| 📊 | **Сводка за день** | Сразу видно количество пар и выбранную дату |
| 🔗 | **Ссылки на дисциплины** | Предметы в расписании становятся ссылками на программу дисциплины |
| 🗂 | **Свёртываемые дисциплины** | Список дисциплин можно свернуть — состояние сохраняется |
| 📧 | **Редизайн почты** | Список писем как в нормальном почтовом клиенте: вкладки, живой поиск, удаление в один клик |
| 🧭 | **Боковая панель** | Аккуратная навигация вместо старого верхнего меню |
| 📱 | **Адаптивность** | Корректно работает на телефонах и планшетах |
| 🔐 | **Умный редирект** | После входа сразу попадаете на расписание (`?mode=ucheba`) |

---

## 📥 Установка

### Шаг 1 — установите менеджер юзерскриптов

Выберите **одно** расширение под свой браузер:

#### Tampermonkey *(рекомендуется)*

| Браузер | Ссылка |
|---|---|
| 🌐 Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) |
| 🦊 Firefox | [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/tampermonkey/) |
| 🧭 Edge | [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) |
| 🅾 Opera | [Opera Addons](https://addons.opera.com/extensions/details/tampermonkey/) |
| 🍎 Safari | [App Store](https://apps.apple.com/app/tampermonkey/id1482490089) |

> 💡 На **Firefox для Android** тоже работает — берите из [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/tampermonkey/).
> Для Safari также есть отличные альтернативы: [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) (бесплатный, open-source) и [Stay](https://apps.apple.com/app/stay-for-safari/id1592417160).

#### Violentmonkey

| Браузер | Ссылка |
|---|---|
| 🌐 Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag) |
| 🦊 Firefox | [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/violentmonkey/) |
| 🧭 Edge | [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/violentmonkey/eeagobfjdenkkddmbclomhiblgggliao) |

> Violentmonkey — полностью бесплатный и open-source: [GitHub](https://github.com/violentmonkey/violentmonkey) · [Сайт](https://violentmonkey.github.io/)

<details>
<summary><b>Другие менеджеры</b></summary>

- **Greasemonkey** (Firefox) — [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/greasemonkey/)
</details>

---

### Шаг 2 — установите скрипт

**Способ 1 — одной кнопкой**

1. Установленное расширение само перехватит ссылку ниже и предложит установить:
   ```text
   https://raw.githubusercontent.com/ApollieKastro/PskTweakUi/main/PskTweakUi.js
   ```
2. Нажмите **«Установить»** ✅

**Способ 2 — вручную (копипаст)**

1. Откройте панель расширения → **«Создать новый скрипт»**
2. Удалите шаблон, вставьте всё содержимое файла [`PskTweakUi.js`](PskTweakUi.js)
3. Сохраните — `Ctrl + S` (или `Cmd + S` на Mac)

---

### Способ 3 — через Greasy Fork

1. Перейдите по ссылке: [PskTweakUi на Greasy Fork](https://greasyfork.org/ru/scripts/592815-psk-tweak-ui)
2. Нажмите кнопку **«Use by extension»** (Использовать расширением)
3. Выберите установленный менеджер скриптов (Tampermonkey, Violentmonkey и др.)
4. Скрипт установится автоматически

---

### Шаг 3 — проверьте

Откройте [system.fgoupsk.ru](https://system.fgoupsk.ru/student/) — интерфейс должен преобразиться. 
Внизу боковой панели появится кнопка **⚙️** с настройками темы.

> ⚠️ Если ничего не произошло — обновите страницу `Ctrl + F5` и убедитесь, что скрипт включён в панели расширения.

---

## 🎛 Использование

- **⚙️ Настройки** — кнопка в подвале боковой панели: тема (светлая / тёмная / системная), закрывается `Esc`
- **Календарь** — кликните по дате, чтобы открыть расписание этого дня; стрелки `‹` `›` листают месяцы
- **◀ День / День ▶** — переключение на предыдущий/следующий день
- **Сегодня** — мгновенный возврат к текущей дате
- **Поиск в почте** — фильтрует письма прямо во время ввода

---

## ❓ FAQ

<details>
<summary><b>Скрипт не устанавливается по ссылке</b></summary>

Скопируйте код вручную (Способ 2 выше). В некоторых версиях браузеров нужно разрешить «Доступ к URL-адресам файлов» или подтвердить установку в настройках расширения.
</details>

<details>
<summary><b>Как отключить скрипт?</b></summary>

Иконка расширения → найдите <b>Psk Tweak Ui</b> → выключите переключатель. Обновите страницу.
</details>

<details>
<summary><b>Тема не меняется / сбрасывается</b></summary>

Проверьте, что сайт не работает в режиме инкогнито без сохранения данных — выбор темы хранится в <code>localStorage</code>.
</details>

---

## 🛠 Разработка

```bash
git clone https://github.com/ApollieKastro/PskTweakUi.git
```

Скрипт — один файл [`PskTweakUi.js`](PskTweakUi.js) без зависимостей. После правок просто вставьте обновлённый код в редактор скриптов расширения.

Нашли баг или хотите предложить функцию — [создавайте issue](https://github.com/ApollieKastro/PskTweakUi/issues).

---

<div align="center">

**[⬆ Установить сейчас](#-установка)** · Made with ❤️ by **AbrikosV**

📄 Лицензия [GPL-3.0](LICENSE)

</div>
