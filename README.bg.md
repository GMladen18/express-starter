# My Express App 🚀

Малък уебсайт, който можеш да стартираш на своя компютър и да променяш както искаш.
Започва като пример „Hello, World!“, който помни имена в малка база данни (SQLite),
а ти го превръщаш в **собствената си идея** с помощта на Claude Code.

Направен е с [Node.js](https://nodejs.org/) и [Express](https://expressjs.com/). Базата данни се използва чрез
[Prisma](https://www.prisma.io/), така че по-късно екипът може да премине от SQLite към MongoDB, без да пренаписва приложението.

🇬🇧 [Read in English](README.md)

## 1. Отвори терминал

- **Windows:** натисни клавиша Windows, напиши `PowerShell` и натисни Enter.
- **Mac:** натисни `Cmd + Space`, напиши `Terminal` и натисни Enter.
- **Linux:** натисни `Ctrl + Alt + T`.

## 2. Инсталирай Node.js (само веднъж)

Node.js изпълнява JavaScript на компютъра ти. С него идва `npm`, който инсталира всичко останало, нужно на проекта.

**Windows:** в PowerShell изпълни:
```powershell
winget install OpenJS.NodeJS.LTS
```
(Нямаш `winget`? Свали **LTS** инсталатора от [nodejs.org/en/download](https://nodejs.org/en/download) и натискай *Next* на всеки екран.)

**Mac:** свали **LTS** инсталатора (`.pkg`) от [nodejs.org/en/download](https://nodejs.org/en/download) и го пусни.
(Ползваш Homebrew? `brew install node` също става.)

**Linux:** отвори [nodejs.org/en/download](https://nodejs.org/en/download), избери *Linux* и копирай командите, които показва.

Сега **затвори терминала и отвори нов**, после провери дали е станало:
```bash
node --version
npm --version
```
Трябва да видиш нещо като `v24.x.x` (всичко от `v20.12` нагоре става) и `11.x.x`.

## 3. Вземи проекта

Нужен ти е **Git**: той сваля проекта и споделя работата ти с екипа.

- **Windows:** инсталирай **Git for Windows** от [git-scm.com/downloads/win](https://git-scm.com/downloads/win).
  Пусни инсталатора и натискай *Next* на всеки екран (остави стандартните настройки). Claude Code също има нужда от него.
- **Mac:** изпълни `git --version`. Ако предложи да инсталира developer tools, натисни *Install*.
- **Linux:** провери с `git --version` (инсталирай пакета `git`, ако липсва).

**Един от екипа** прави копие на проекта за целия екип в GitHub (трябва ти безплатен акаунт в [GitHub](https://github.com/)):

1. На GitHub страницата на този проект натисни зеления бутон **Use this template**, после **Create a new repository**.
2. Дай му име (например `our-recipe-app`) и натисни **Create repository**.
3. Добави съотборниците: **Settings → Collaborators → Add people**.

**Всеки** след това копира хранилището на екипа на компютъра си. На неговата GitHub страница натисни зеления бутон
**Code**, копирай адреса и изпълни в терминала:
```bash
git clone <адрес>
cd <име-на-хранилището>
```
(Използвай истинското име на хранилището. Не използвай **Download ZIP**: без Git `/save` и `/sync` не могат да споделят работата ти.)

## 4. Стартирай

```bash
npm install
npm run db:init
npm run dev
```

- `npm install` сваля Express, Prisma и другите инструменти в `node_modules/` и създава файла с настройки `.env`.
  Първия път отнема около минута. Пускай го отново, когато някой от екипа добави нещо ново.
- `npm run db:init` създава базата данни (нужна е само веднъж).
- `npm run dev` стартира приложението. То се рестартира само всеки път, когато запазиш файл.

Отвори **http://localhost:8000** в браузъра. 🎉

За да спреш приложението, отиди в терминала и натисни `Ctrl + C`.

## 5. Направи собствената си идея с Claude Code

[Claude Code](https://code.claude.com/docs/en/overview) е AI помощник, който пише приложението заедно с теб.
Не ти трябва акаунт в Claude: менторът ти дава ключ (виж по-долу). (Пълно официално ръководство: [Terminal guide for new users](https://code.claude.com/docs/en/terminal-guide).)

### Инсталирай Claude Code (само веднъж)

**Windows:** трябва ти Git for Windows (стъпка 3).
После отвори **PowerShell** (`Win + X`, после *Windows PowerShell*; редът трябва да започва с `PS`) и изпълни:
```powershell
irm https://claude.ai/install.ps1 | iex
```

**Mac и Linux:** в терминала изпълни:
```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Докато сваля, не показва напредък, затова изчакай да видиш **„Claude Code successfully installed!“**.
После **затвори терминала и отвори нов** и провери:
```bash
claude --version
```

### Добави ключа си (само веднъж)

Проектът говори с AI чрез **OpenRouter**. Менторът ти дава ключ: тайна парола, която започва с `sk-or-`.
В папката `.claude` на проекта (до `settings.json`) създай нов файл `settings.local.json` с това съдържание
и постави ключа между кавичките:

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-or-v1-paste-your-key-here"
  }
}
```

Този файл остава само на твоя компютър: той е в `.gitignore`, затова `/save` никога не го споделя.
Никога не поставяй ключа другаде (в код, чатове или снимки на екрана).

### Стартирай го

Влез в папката на проекта (стъпка 3) и изпълни:

```bash
claude
```

Напиши `/status`, за да провериш, че използва OpenRouter.

**При първото стартиране пита за тема и „login method“?** Този първи екран още не чете ключа от файла.
Не избирай login method. Натисни `Ctrl + C` и го стартирай веднъж с ключа, написан в терминала:

- **Mac / Linux:** `ANTHROPIC_AUTH_TOKEN="sk-or-v1-твоят-ключ" claude`
- **Windows (PowerShell):** `$env:ANTHROPIC_AUTH_TOKEN="sk-or-v1-твоят-ключ"; claude`

След това обикновеното `claude` работи.

Няколко неща, които е добре да знаеш: в терминала не може да кликаш (използвай стрелките); `Esc` спира Claude, ако е зает;
`/help` показва командите; напиши `exit`, за да излезеш.

Първия път той ще **те интервюира** за идеята ти, на български или английски, както предпочиташ.
Не е нужно да знаеш нищо техническо: просто разкажи какво искаш да направиш.
В края записва идеята и план стъпка по стъпка във файл, наречен `PROJECT.md`.

След това напиши `/next`. Той строи приложението на малки стъпки и проверява, че работи.
Отвори **http://localhost:8000** (стъпка 4), за да видиш всяка промяна. Искаш да смениш идеята по-късно? Напиши `/new-project`.

> Съвет: дръж приложението пуснато (`npm run dev`) в един прозорец на терминала, а Claude във втори.

### Роли в екипа

Всеки в екипа си избира роля. Claude пита каква е твоята и се фокусира върху тази част от проекта:

| Роля | Какво прави | Започва с |
|------|-------------|-----------|
| Собственик на продукта | Определя идеята и плана (`PROJECT.md`) | интервюто по-горе (`/new-project`) |
| Дизайнер / frontend | Цветове, шрифтове, анимации, JavaScript | `/new-design` |
| Backend разработчик | Данни, логика и тестове | плана за изграждане в `PROJECT.md` |

### Полезни команди

| Напиши | Какво се случва |
|--------|-----------------|
| `/next` | Строи следващата точка от плана ти и ти казва къде да гледаш |
| `/add-feature` | Имаш нова идея? Кратък разговор я добавя към плана |
| `/save` | Проверява работата ти, запазва я и я споделя с екипа |
| `/sync` | Взима работата на колегите ти (прави го, преди да започнеш) |
| `/new-design` | Интервюто за дизайн (виж по-долу) |

Claude също подрежда кода ти и пуска тестовете автоматично и няма да каже „готово“, докато тестовете не минават.
За да напълниш приложението с примерно съдържание, пусни `npm run db:seed` (след `db:init`).
За да видиш какво е записано в базата данни, пусни `npm run db:studio` (отваря се в браузъра).

### Направи го красиво: интервюто за дизайн

Дизайнерът пише `/new-design`. Claude пита, на български или английски, как да изглежда приложението: настроение, цветове,
шрифт, форми, движение и подредба. Предлага готови варианти за избор, после записва `DESIGN.md`
и задава цветовете и шрифтовете в CSS.

След това стартирай приложението и презареди браузъра: новите цветове и шрифтове се виждат веднага. Кажи на Claude какво да промени
(„повече цвят“, „по-малко движение“) и повтаряй, докато ти хареса.

**По избор, за дизайнера:** остави Claude сам да разгледа страницата в истински браузър:
```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

> Ако промениш какво помни приложението (нов вид информация), базата данни се нулира. Claude ще ти каже преди това
> и ще те помоли сам да пуснеш `npm run db:init` (можеш да напишеш `! npm run db:init` направо в Claude).

## 6. Промени нещо сам

Отвори папката на проекта в редактор (например [VS Code](https://code.visualstudio.com/)).
Промени `src/views/hello/index.njk`, запази файла и презареди браузъра. Страницата се променя веднага.

| Файл | Какво прави |
|------|-------------|
| `src/server.js` | Стартира приложението на порт 8000 |
| `src/app.js` | Създава и настройва приложението (`createApp`) |
| `src/controllers/` | Страниците (routes): получават заявка и връщат страница |
| `src/models/` | Четене и записване на данни (целият код за базата данни е тук) |
| `src/db.js` | Връзката с базата данни (Prisma) |
| `prisma/schema.prisma` | Как е устроена базата данни: какво помни приложението |
| `src/seed.js` | Примерно съдържание за базата (`npm run db:seed`) |
| `src/views/` | Как изглеждат страниците (HTML с [Nunjucks](https://mozilla.github.io/nunjucks/templating.html)) |
| `src/public/css/style.css` | Цветове, шрифтове и подредба (CSS). Променливите на дизайна са най-отгоре |
| `src/public/js/` | JavaScript, който работи в браузъра: анимации и взаимодействия |
| `tests/` | Автоматични проверки (стартират се с `npm test`) |
| `package.json` | Инструментите на проекта и командите `npm run ...` |
| `.env` | Твоите локални настройки (адрес на базата, порт). Не се споделя, създава се от `npm install` |
| `PROJECT.md` | Твоята идея и план за изграждане (създава се от интервюто) |
| `DESIGN.md` | Как да изглежда приложението (създава се от интервюто за дизайн) |
| `CLAUDE.md` | Инструкции, които казват на Claude как е организиран проектът |
| `.claude/rules/` | Кратки правила, които Claude следва за всяка част (страници, база данни, HTML, тестове) |
| `.claude/skills/` | Командите: `new-project`, `new-design`, `next`, `add-feature`, `save`, `sync` |
| `.claude/hooks/` | Автоматично подреждане след промени и проверката „тестовете трябва да минават“ |
| `prisma/dev.sqlite` | Самата база данни (създава се с `db:init`) |

За да започнеш с празна база, пусни отново `npm run db:init`.

## Преминаване към MongoDB (за ментори и backend разработчици)

Целият код за базата минава през Prisma в `src/models/`, така че контролерите, страниците и тестовете остават същите.
Нужна ти е MongoDB база, която работи като *replica set*: безплатен клъстер в [MongoDB Atlas](https://www.mongodb.com/atlas)
става направо.

1. В `prisma/schema.prisma` сложи `provider = "mongodb"` и смени всяко `id` с MongoDB id:
   ```prisma
   model Message {
     id        String   @id @default(auto()) @map("_id") @db.ObjectId
     name      String
     createdAt DateTime @default(now())
   }
   ```
   Полета, които сочат към друг модел, стават `authorId String @db.ObjectId`.
2. В `.env` сложи адреса за връзка (с име на базата накрая) и отделна, празна база за тестовете:
   ```bash
   DATABASE_URL="mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/myapp"
   TEST_DATABASE_URL="mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/myapp-test"
   ```
3. В `package.json` смени скрипта `test` на `node --test --test-concurrency=1` (тестовите файлове вече споделят една база).
4. Пусни `npm install`, `npm run db:init` и `npm run db:seed`.
5. Вече id-тата са текст, а не числа: в контролерите подавай id-тата от адреса такива, каквито са (махни `Number(...)`).

## Нещо не работи?

| Проблем | Решение |
|---------|---------|
| `node: command not found` / `'node' is not recognized` | Затвори терминала и отвори нов. Пак не работи? Повтори стъпка 2. |
| Windows: `npm.ps1 cannot be loaded because running scripts is disabled` | Изпълни `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, отговори с `Y` и опитай пак. |
| `No such file or directory` / `Cannot find path` / `Could not read package.json` | Не си в правилната папка. Повтори командата `cd` от стъпка 3. |
| `Cannot find module` / `@prisma/client did not initialize yet` | Пусни отново `npm install`. |
| `The table ... does not exist` | Базата данни липсва или е стара. Пусни `npm run db:init` (и `npm run db:seed`). |
| `EADDRINUSE: address already in use` | Приложението вече работи в друг прозорец на терминала. Затвори го или натисни `Ctrl + C` там. |
| `'irm' is not recognized` | Във CMD си, а не в PowerShell. Отвори PowerShell (`Win + X`, после *Windows PowerShell*). |
| `claude: command not found` / `'claude' is not recognized` | Затвори терминала и отвори нов. Още не работи? Mac/Linux: изпълни `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc` (на Linux `~/.bashrc`) и отвори нов терминал. Windows: виж [ръководството за проблеми](https://code.claude.com/docs/en/terminal-guide#windows-troubleshooting). |
| `Claude Code on Windows requires either Git for Windows...` | Инсталирай Git for Windows (виж стъпка 3), после отвори нов PowerShell. |
| Claude иска да влезеш в акаунт или казва `401` / `Invalid API key` | Провери ключа в `.claude/settings.local.json` (копиран изцяло, между кавичките). Влизал си с акаунт в Claude преди? Напиши `/logout` и стартирай `claude` отново. |
| `402` / „Insufficient credits“ | Ключът за OpenRouter няма повече кредит. Попитай ментора. |
| Грешка при инсталация с `<!DOCTYPE html>` | Изпълни командата отново. На Mac можеш да ползваш `brew install --cask claude-code`. |
| Браузърът казва „can't connect“ | Провери дали терминалът още показва `Running on http://localhost:8000`. |

Още не се получава? Копирай червения текст с грешката и попитай ментора.
