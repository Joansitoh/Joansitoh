<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/cover-dark-mobile.svg">
  <source media="(max-width: 600px)" srcset="assets/cover-light-mobile.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-dark.svg">
  <img src="assets/cover-light.svg" width="100%" alt="Cover of a troubleshooting guide, drawn like wordless assembly instructions. First panel, crossed out: a person alone with a broken, smoking computer. Second panel, ticked: the same person and Joan, in a cap and holding a wrench, next to a computer that works.">
</picture>

# Is something on your computer bothering you?

I'm Joan Cabrera, also known as Joansiitoh, a full-stack and systems developer in Barcelona. I build small, sharp tools for Windows, Linux and the browser. Find your symptom below: every fix is a public repository.

**[joancabrera.es](https://joancabrera.es)** · [Email](mailto:dev@joancabrera.es) · [LinkedIn](https://www.linkedin.com/in/joancabreragarcia) · [X](https://twitter.com/joansiitohtv)

## Common symptoms

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Fig.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Symptom and fix |
| :---: | :--- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/taskbar-dark.svg"><img src="assets/taskbar-light.svg" width="150" alt="A taskbar being fitted into a monitor"></picture> | **Your taskbar is from the wrong Windows**<br><br>Install **[lumbak](https://github.com/Joansitoh/lumbak)**. It replaces the taskbar, Start menu, tray and notifications with the Windows 7, 8.1, 10 or 11 ones, or with a dock. Native Rust, no web view. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/snip-dark.svg"><img src="assets/snip-light.svg" width="150" alt="Scissors cutting the corner off a picture"></picture> | **You need a screenshot, or the text inside one**<br><br>Install **[Kirie](https://github.com/Joansitoh/kirie)**. Screenshots, screen recording, text capture and an editor for Windows, in one 2 MB Rust exe. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/voice-dark.svg"><img src="assets/voice-light.svg" width="150" alt="A voice note turning into lines of text"></picture> | **Someone sent you a very long voice note**<br><br>Install **[Kikigaki](https://github.com/Joansitoh/kikigaki)**. It transcribes WhatsApp Desktop voice notes on your own PC, without sending them anywhere. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/loud-dark.svg"><img src="assets/loud-light.svg" width="150" alt="A speaker whose loudest peaks are cut off"></picture> | **A video just blew your ears out**<br><br>Add **[Decibel Limiter](https://github.com/Joansitoh/decibel-limiter)** to [Chrome](https://chromewebstore.google.com/detail/decibel-limiter/jhdflfacjalpcajleapijmclnbilnjlh) or [Firefox](https://addons.mozilla.org/firefox/addon/decibel-limiter/). It turns loud peaks down before you hear them. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/firewall-dark.svg"><img src="assets/firewall-light.svg" width="150" alt="A server with two open ports and one blocked"></picture> | **You never remember the firewall commands**<br><br>Use **[UFW Manager GUI](https://github.com/Joansitoh/ufw_manager_gui)**. Open and close the ports of a remote Linux machine over SSH, from a window. My most starred repository. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/ssh-dark.svg"><img src="assets/ssh-light.svg" width="150" alt="A door with the number 22 and an eye on it"></picture> | **Someone keeps knocking on port 22**<br><br>Set up **[Netvisr SSH Monitor](https://github.com/Joansitoh/ssh_monitor)**. It shows SSH and sudo activity on your machines. Its [filter](https://github.com/Joansitoh/ssh_monitor_filter) bans offenders. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/theme-dark.svg"><img src="assets/theme-light.svg" width="150" alt="A desktop hanging from a coat hanger"></picture> | **You moved to Linux and miss how Windows 11 looks**<br><br>Dress it in **[Glasspane](https://github.com/Joansitoh/glasspane-theme)**, a dark, glassy theme for KDE Plasma 6 with its own start menu. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/battery-dark.svg"><img src="assets/battery-light.svg" width="150" alt="A nearly empty battery"></picture> | **Your laptop dies without warning**<br><br>Run **[battery-alerts](https://github.com/Joansitoh/battery-alerts)**, a small shell script that sends battery notifications on Linux. |

<details>
<summary><b>Less common symptoms</b></summary>

<br>

- **You need a CV.** Open [CV Forge](https://cv-forge-ashen.vercel.app), fill it in and export a PDF. [Code](https://github.com/Joansitoh/cv-forge).
- **You have too many Edge profiles.** [Edge Profile Manager](https://github.com/Joansitoh/edge-profile-manager) switches between them.
- **You want to edit a [Horizon](https://github.com/horizon-rust/horizon) replay.** [Replay Studio](https://github.com/Joansitoh/replay-studio) is the editor, as a sandboxed WebAssembly mod.
- **You have to click the same spot all day.** [BitClicker](https://github.com/Joansitoh/bit-clicker) does it for you on Windows.
- **You want to see a site on several devices at once.** [Multi Browser Checker](https://github.com/Joansitoh/multi-browser-checker) puts them in one view.
- **Your wallpaper needs a neon sign.** [Lively Neon Sign](https://github.com/Joansitoh/lively-neon-sign) is one, and you can customise it.

</details>

## Service history

Same technician, better tools.

<table>
<tr>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/year-2018-dark.svg"><img src="assets/year-2018-light.svg" width="100%" alt="A person puzzled by a smoking block"></picture>
<br><b>2018. Hello, world</b><br>
Java, a Minecraft server and a lot of stack traces.
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/year-2021-dark.svg"><img src="assets/year-2021-light.svg" width="100%" alt="A person throwing a grappling hook onto a stack of blocks"></picture>
<br><b>2021. Plugins for real networks</b><br>
Spigot and BungeeCord: <a href="https://github.com/Joansitoh/minecraft-lunarparty-plugin">parties</a>, <a href="https://github.com/Joansitoh/minecraft-bungeestaffs-plugin">staff tools</a> and <a href="https://github.com/Joansitoh/minecraft-grapple-plugin">grappling hooks</a>.
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/year-2023-dark.svg"><img src="assets/year-2023-light.svg" width="100%" alt="A person next to a server with a shield"></picture>
<br><b>2023. Own the servers too</b><br>
Linux, Nginx, Apache and the <a href="https://github.com/Joansitoh/ufw_manager_gui">firewall manager</a> I needed.
</td>
</tr>
<tr>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/year-2024-dark.svg"><img src="assets/year-2024-light.svg" width="100%" alt="A person pointing at a dashboard"></picture>
<br><b>2024. React, Electron, dashboards</b><br>
<a href="https://github.com/Joansitoh/ssh_monitor">SSH Monitor</a>, <a href="https://github.com/Joansitoh/bit-clicker">BitClicker</a> and a pile of small tools.
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/year-2025-dark.svg"><img src="assets/year-2025-light.svg" width="100%" alt="A person and a robot greeting each other"></picture>
<br><b>2025. Agents join the team</b><br>
<a href="https://github.com/Joansitoh/cv-forge">CV Forge</a>, and automation pipelines with LLM agents.
</td>
<td width="33%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/year-2026-dark.svg"><img src="assets/year-2026-light.svg" width="100%" alt="The same person, now with a cap and a wrench, next to a finished desktop"></picture>
<br><b>2026. Rust, Wasm and the desktop</b><br>
<a href="https://github.com/Joansitoh/lumbak">lumbak</a>, <a href="https://github.com/Joansitoh/kirie">Kirie</a>, <a href="https://github.com/Joansitoh/kikigaki">Kikigaki</a>, <a href="https://github.com/Joansitoh/decibel-limiter">Decibel Limiter</a>, <a href="https://github.com/Joansitoh/glasspane-theme">Glasspane</a> and <a href="https://github.com/Joansitoh/replay-studio">Replay Studio</a>.
</td>
</tr>
</table>

## Safety information

> [!WARNING]
> Kikigaki is not affiliated with WhatsApp. It depends on how WhatsApp works inside, so an update may break it. If that happens, it tells you below the note.

> [!NOTE]
> The lumbak and Kikigaki installers are not signed, so Windows may show a warning when you open them. Their source code is in their repositories.

## Technical specifications

| Model | Full-stack and systems developer |
| --- | --- |
| **Made in** | Barcelona |
| **In service since** | 2018 |
| **Compatible with** | Windows, Linux, Android and any browser tab |
| **Likes** | Small, sharp tools and interfaces that feel instant |
| **Known behaviour** | Automates anything it has to do twice |
| **Power supply** | [Coffee](https://buymeacoffee.com/joancabrera) |
| **Status** | Open to new projects |

<details>
<summary><b>Previous model: Minecraft developer</b></summary>

<br>

I started with Java plugins for Minecraft servers. I was Head Developer at SnowCrash, Annihilate, SkillWars, Kirei and Ascend, and a developer at ColdNetwork.

Spare parts are still available: [sLibs](https://github.com/Joansitoh/minecraft-slibs-api), [BungeeStaffs](https://github.com/Joansitoh/minecraft-bungeestaffs-plugin), [LunarParty](https://github.com/Joansitoh/minecraft-lunarparty-plugin) and [Grapple](https://github.com/Joansitoh/minecraft-grapple-plugin).

</details>

## Parts included

50 parts. Allen key not supplied.

| | Kind | Contents |
| :---: | :--- | :--- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/part-languages-dark.svg"><img src="assets/part-languages-light.svg" width="32" alt=""></picture> | **Languages** | `TypeScript` `JavaScript` `Rust` `Java` `Python` `Kotlin` `PHP` `Lua` `Bash` `QML` `HTML` `CSS` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/part-interfaces-dark.svg"><img src="assets/part-interfaces-light.svg" width="32" alt=""></picture> | **Interfaces** | `React` `Vue` `Nuxt` `Vite` `Tailwind CSS` `Element Plus` `PrimeVue` `GSAP` `Three.js` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/part-desktop-dark.svg"><img src="assets/part-desktop-light.svg" width="32" alt=""></picture> | **Desktop and mobile** | `Electron` `Tauri` `Slint` `Capacitor` `Android` `KDE Plasma` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/part-backend-dark.svg"><img src="assets/part-backend-light.svg" width="32" alt=""></picture> | **Back end** | `Node.js` `Bun` `Express` `Socket.IO` `PostgreSQL` `MySQL` `MongoDB` `Redis` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/part-servers-dark.svg"><img src="assets/part-servers-light.svg" width="32" alt=""></picture> | **Servers** | `Linux` `Nginx` `Apache` `Docker` `UFW` `rsyslog` `GitHub Actions` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/part-mods-dark.svg"><img src="assets/part-mods-light.svg" width="32" alt=""></picture> | **Extensions and mods** | `WebExtensions` `WebAssembly` `Spigot` `BungeeCord` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/part-automation-dark.svg"><img src="assets/part-automation-light.svg" width="32" alt=""></picture> | **Automation** | `n8n` `Claude Code` `LLM agents` `Playwright` |

## Uptime

The technician was told to take a day off. This is how that is going.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Joansitoh/Joansitoh/output/streak-dark.svg">
  <img src="https://raw.githubusercontent.com/Joansitoh/Joansitoh/output/streak-light.svg" width="100%" alt="A factory sign that counts my days in a row with contributions, updated daily. Below it: best streak, best day, active days this year and all-time contributions.">
</picture>

## Automatic diagnostics

If the display starts glitching, check for bugs. Do not trust the display.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Joansitoh/Joansitoh/output/contributions-dark.svg">
  <img src="https://raw.githubusercontent.com/Joansitoh/Joansitoh/output/contributions-light.svg" width="100%" alt="My contribution graph on the screen of a diagnostic machine. A ladybird jumps on top and the squares start to glitch, turn green and spell: no bugs found. The ladybird whistles.">
</picture>

## If the problem persists

Contact the manufacturer: **[dev@joancabrera.es](mailto:dev@joancabrera.es)**
