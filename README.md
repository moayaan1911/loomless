

<div align="center">

<img src="./assets/loomless-icon.png" alt="LoomLess icon" width="110" height="110">

### **LoomLess**

**Record anything. Keep everything.**

A privacy-first screen recorder that lives in Chrome. Capture, annotate, edit and export
on your own machine. No account, no upload, no watermark, no time limit.

[![Chrome Web Store](https://img.shields.io/badge/Add_to_Chrome-Free-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/loomless/hpblkhdjmbiokmnemdmccpppjeoddecj)
[![Website](https://img.shields.io/badge/loomless.fun-Live-4b45e8?style=for-the-badge&logo=vercel&logoColor=white)](https://loomless.fun)
[![Peerlist](https://img.shields.io/badge/Peerlist-Launchpad-00AA45?style=for-the-badge&logo=peerlist&logoColor=white)](https://peerlist.io/ayaaneth/project/loomless--screen-recorder-for-mac--chrome)
[![Donate](https://img.shields.io/badge/Support-Donate-ff69b4?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://moayaan.com/donate)

![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=flat-square&logo=googlechrome&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla-JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Local only](https://img.shields.io/badge/100%25-local-6a9bcc?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-788c5d?style=flat-square)

**🚫 No sign-up** &nbsp;•&nbsp; **💳 No payment** &nbsp;•&nbsp; **☁️ No cloud** &nbsp;•&nbsp; **🕵️ No tracking** &nbsp;•&nbsp; **🎞️ No watermark**

[⚡ What it does](#-what-loomless-does) &nbsp;•&nbsp; [✨ Features](#-features) &nbsp;•&nbsp; [📸 Screenshots](#-screenshots) &nbsp;•&nbsp; [🚀 Install](#-installation) &nbsp;•&nbsp; [🎯 How it works](#-how-a-recording-goes) &nbsp;•&nbsp; [🗺️ Roadmap](#️-roadmap) &nbsp;•&nbsp; [❓ FAQ](#-faq)

</div>

<a href="https://loomless.fun">
  <img src="./website/public/opt/studio-1.webp" alt="LoomLess Studio recording modes for screen, window and tab capture" width="100%" />
</a>

<p align="center"><b>▶ <a href="./website/public/opt/demo.mp4">Watch the 12 second tour</a></b> &nbsp;·&nbsp; recorder, annotation toolbar, editor, export</p>

---

## ⚡ What LoomLess does

LoomLess is a **Chrome screen recorder** with an editor built into the same tab as your recording.

|  | |
| :--- | :--- |
| 🖥️ **Captures anything Chrome can see** | Your whole screen, one application window, or a single browser tab |
| 🎙️ **Adds a face and a voice** | Webcam bubble you can drag anywhere before you hit record, plus microphone |
| ✏️ **Lets you draw on the live page** | Pen, arrow, rectangle, highlight, text and eraser while the recording keeps running |
| 🎛️ **Keeps controls within reach** | Floating pause, resume and stop that follow you across tabs |
| ✂️ **Edits locally** | Trim the start and end, crop to a rectangle, set speed from 0.5x to 2x |
| 💾 **Hands you a file** | WebM or MP4 written straight to your own disk, no upload step anywhere |

> **The whole point:** the recording never leaves your device. There is no LoomLess server to
> upload to, no account to create and no analytics script watching what you do.

---

## 🆚 Why local-first

| Cloud recorders | LoomLess |
| :--- | :--- |
| Sign up, then verify your email | Open the extension and record |
| Monthly subscription for longer clips | Free, no tiers, no card |
| Your file is uploaded before you can share it | The file is written to your disk |
| Watermark on the free plan | No watermark, ever |
| Usage tracked against your account | No accounts, so nothing to track |
| Recording limits and storage caps | No length or size cap from us |
| Editing happens on someone else's machine | Trim, crop and speed are all in the browser |

---

## 📌 Product status

| Surface | Status | What ships today |
| :--- | :--- | :--- |
| 🌐 **Chrome extension (Studio)** | ✅ **Stable, v5.0.0** | Recording, live annotation, floating controls, editor, local export |
| 🌍 **Landing page** | ✅ **Live** | [loomless.fun](https://loomless.fun), built with Next.js 16 |
| 🖥️ **macOS desktop app** | ⚠️ **Legacy, not maintained** | v1.0.0 stays in `desktop-app/` and Releases for reference only. No builds, no support, no fixes. Everything new ships in the extension. |

---

## ✨ Features

<details open>
<summary><b>🎥 Capture</b></summary>

<br/>

| Feature | Description |
| :--- | :--- |
| 🖥️ **Screen, window or tab** | Pick the whole screen, a single application window, or one browser tab |
| 🎙️ **Microphone** | Narrate while you record, recorded with the screen track |
| 📷 **Camera overlay** | A draggable webcam bubble composited over the capture |
| 🎭 **No double capture** | Screens, windows and tabs are mutually exclusive, so nothing is duplicated |
| ⏸️ **Pause and resume** | Stop recording without ending the session or losing the file |

</details>

<details open>
<summary><b>✏️ Annotate while recording</b></summary>

<br/>

| Tool | Use it for |
| :--- | :--- |
| 🖊️ **Pen** | Freehand circles and underlines |
| ➡️ **Arrow** | Point at the exact control you mean |
| ⬛ **Rectangle** | Box a region or a value |
| 🖍️ **Highlight** | Draw attention without covering the text |
| 🅰️ **Text** | Type a note straight onto the page |
| 🧽 **Eraser** | Take a stroke back |

</details>

<details open>
<summary><b>🎛️ Floating controls</b></summary>

<br/>

| Feature | Description |
| :--- | :--- |
| ⏯️ **Pause / resume** | Control the recording without leaving the page you are demoing |
| ⏹️ **Stop** | End the recording from the floating bar |
| 🌐 **Follows you across tabs** | The bar stays available as you keep presenting |
| 🖱️ **Drag to reposition** | Put it wherever it does not cover your content |

</details>

<details open>
<summary><b>🎞️ Editor and export</b></summary>

<br/>

| Feature | Description |
| :--- | :--- |
| ✂️ **Trim** | Cut the dead air from the start and the end |
| 🎯 **Crop** | Select a rectangle and keep the focus on it |
| ⚡ **Speed** | 0.5x to 2x playback for walkthroughs |
| 👁️ **Live preview** | See the edit before you commit to it |
| 📦 **WebM or MP4** | Export the container you need |
| 💾 **Local processing** | Every step runs in the browser, none of it on a server |

</details>

<details>
<summary><b>🛡️ Privacy and security</b></summary>

<br/>

| Feature | Description |
| :--- | :--- |
| 🚫 **No account** | Nothing to register, nothing to confirm |
| ☁️ **No cloud** | Recordings are saved to your device and nowhere else |
| 🕵️ **No analytics** | No telemetry, no cookies for tracking, no browsing history |
| 🔓 **Open source** | You can read the code you are trusting |
| 💰 **No premium tier** | Every feature is free |

</details>

---

## 📸 Screenshots

| Capture modes | Floating controls and annotation |
| :---: | :---: |
| <img src="./website/public/opt/studio-1.webp" alt="LoomLess Studio recording modes for screen, window and tab capture" width="100%" /> | <img src="./website/public/opt/studio-2.webp" alt="Floating recording controls and the annotation toolbar drawn over a live page" width="100%" /> |

| Built-in editor | Studio |
| :---: | :---: |
| <img src="./website/public/opt/studio-3.webp" alt="LoomLess built-in editor with trim, crop and speed controls" width="100%" /> | <img src="./website/public/opt/studio-4.webp" alt="LoomLess Studio interface" width="100%" /> |

> Every screenshot above is a file in this repo, so they render straight from GitHub.

---

## 🚀 Installation

### 📦 Option 1: Chrome extension (recommended)

<div align="center">

[![Install from Chrome Web Store](https://img.shields.io/badge/Install_from-Chrome_Web_Store-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)](https://chromewebstore.google.com/detail/loomless/hpblkhdjmbiokmnemdmccpppjeoddecj)

</div>

Click the button, hit **"Add to Chrome"**, pin it, and you are recording. 🎉
Want to read about it first? **[loomless.fun](https://loomless.fun)** has the details, the FAQ and the privacy policy.

### 🛠️ Option 2: Manual Extension Installation (For Developers)

<details>
<summary><b>Click to expand installation steps</b></summary>

<br/>

**Step 1:** Clone the repository

```bash
git clone https://github.com/moayaan1911/loomless.git
cd loomless
```

**Step 2:** Open Chrome Extensions

```
Navigate to: chrome://extensions/
```

**Step 3:** Enable Developer Mode

```
Toggle "Developer mode" switch (top-right corner)
```

**Step 4:** Load the Extension

```
Click "Load unpacked" → Select the "studio-extension" folder
```

**Step 5:** Pin for Easy Access

```
Click puzzle icon 🧩 → Pin LoomLess 📌
```

</details>

### 🖥️ Desktop app (macOS): not maintained

The macOS desktop app is no longer developed, built, or supported. The v1.0.0 build is still in this repo under `desktop-app/` and in GitHub Releases for anyone who wants to read or run it, but it receives no updates. New work goes into the Chrome extension only.

---

## 🎯 How a recording goes

```
1.  Click the LoomLess icon in the toolbar
2.  Pick what to record:  whole screen | application window | browser tab
3.  Add a face and a voice if you want them:  camera bubble, microphone
4.  Drag the camera bubble where it will not cover anything
5.  Hit start, then demo your thing
6.  Draw on the page while it records:  pen, arrow, rectangle, highlight, text
7.  Pause, resume or stop from the floating bar, which follows you across tabs
8.  Trim, crop and set the speed in the editor
9.  Export WebM or MP4 straight to your disk
```

| Pro tip | Why |
| :--- | :--- |
| 📌 **Pin the extension** | One click instead of two, every time |
| 📷 **Position the bubble first** | Moving it mid-recording is not possible |
| 🌐 **Record the tab, not the screen** | Sharpest result for browser content, and no desktop clutter |
| ✂️ **Trim before you crop** | Cheaper to judge the cut on the full frame |
| ⚡ **1.5x for walkthroughs** | Reviews and demos land better when they move |
| 📦 **MP4 for sharing** | Plays anywhere, including chat apps that reject WebM |

---

## 🧱 Built with

| Layer | What it is |
| :--- | :--- |
| ![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=flat-square&logo=googlechrome&logoColor=white) | Extension platform |
| ![JavaScript](https://img.shields.io/badge/Vanilla-JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat-square&logo=css3&logoColor=white) | Recorder, editor and overlay, no framework in the extension |
| ![MediaRecorder](https://img.shields.io/badge/API-MediaRecorder-FF6B6B?style=flat-square) | Screen and audio capture |
| ![getUserMedia](https://img.shields.io/badge/API-getUserMedia-27AE60?style=flat-square) | Camera and microphone access |
| ![Canvas](https://img.shields.io/badge/API-Canvas-9B59B6?style=flat-square) | Webcam compositing, annotation surface and export |
| ![Chrome Storage](https://img.shields.io/badge/API-chrome.storage-4285F4?style=flat-square) | Local settings, cached locally only |
| ![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black) ![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) | Landing page at [loomless.fun](https://loomless.fun) |
| ![WebGL](https://img.shields.io/badge/WebGL-Custom_shader-990000?style=flat-square&logo=webgl&logoColor=white) | The animated aperture background on the site, drawn by hand |
| ![Tauri](https://img.shields.io/badge/Tauri-v2-24C8D8?style=flat-square&logo=tauri&logoColor=white) ![Rust](https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white) | Legacy desktop app only, not maintained |

### 📁 Project structure

```
loomless/
├── 📂 assets/             # README images and shared media
├── 📂 studio-extension/   # Chrome extension (the shipping product)
│   ├── 📂 popup/          # Toolbar popup
│   ├── 📂 recorder/       # Recording surface, annotation overlay and editor
│   ├── 📂 icons/          # Extension icons
│   ├── background.js      # Service worker
│   └── manifest.json      # Manifest V3
├── 📂 website/            # Landing page (loomless.fun)
│   ├── 📂 app/            # Next.js App Router routes, robots, sitemap, llms.txt
│   ├── 📂 components/     # Nav, footer, JSON-LD, WebGL background
│   ├── 📂 lib/            # Site metadata and FAQ content
│   └── 📂 public/         # Icons, optimised images and the demo clip
├── 📂 desktop-app/        # Legacy Tauri macOS app (not maintained)
│   ├── 📂 src/            # Recorder/editor frontend
│   ├── 📂 src-tauri/      # Rust backend and bundle config
│   └── 📂 sidecar/        # Swift camera overlay binary
├── 📄 README.md
└── 📄 LICENSE
```

---

## 🗺️ Roadmap

| Status | Feature |
| :---: | :--- |
| ✅ | Screen, window and tab recording |
| ✅ | Microphone and camera bubble |
| ✅ | Floating pause, resume and stop controls |
| ✅ | Live annotation: pen, arrow, rectangle, highlight, text, eraser |
| ✅ | Editor: trim, crop, 0.5x to 2x speed |
| ✅ | WebM and MP4 export, all local |
| ✅ | Privacy-first landing page with FAQ and policy |
| ⚠️ | macOS desktop app (legacy, no longer maintained) |
| 🚧 | Keyboard shortcuts for start, pause and stop |
| 🚧 | GIF export for short clips |
| 🚧 | Firefox build |

---

## ❓ FAQ

<details>
<summary><b>Is my recording uploaded anywhere?</b></summary>

<br/>

No. Capture, editing and export all run inside the browser, and the file is written straight
to your disk with Chrome's own downloader. There is no LoomLess server involved.

</details>

<details>
<summary><b>Is there a time limit or a watermark?</b></summary>

<br/>

No length cap, no file size cap from us, and no watermark. What you record is what you get.

</details>

<details>
<summary><b>Do I need an account?</b></summary>

<br/>

No account, no email, no sign-in. Install it, click the icon, record.

</details>

<details>
<summary><b>What does the extension ask permission for?</b></summary>

<br/>

Only what the flow needs: open the recorder, show floating controls over the page you are
recording, and save your file. The exact list is in the
[privacy policy](https://loomless.fun/loomless-studio-privacy-policy).

</details>

More answers: **[loomless.fun/faq](https://loomless.fun/faq)**

---

## 🤝 Contributing

Contributions are welcome.

1. 🍴 Fork the repository
2. 🌿 Create a branch (`git checkout -b feature/amazing-feature`)
3. 💾 Commit your changes (`git commit -m 'Add amazing feature'`)
4. 📤 Push to the branch (`git push origin feature/amazing-feature`)
5. 🔃 Open a Pull Request

**Good first contributions:** bug fixes, editor polish, keyboard shortcuts, accessibility
passes on the recorder UI, documentation, and translations.

---

## 💜 Support

<div align="center">

If LoomLess is useful to you, here is what actually helps:

⭐ **Star this repo** &nbsp;·&nbsp; 🐛 **Report bugs** &nbsp;·&nbsp; 📢 **Share [loomless.fun](https://loomless.fun)**

[![Support My Work](https://img.shields.io/badge/Support_My_Work-Donate-ff69b4?style=for-the-badge)](https://moayaan.com/donate)

</div>

---

## 📄 License

Released under the **MIT License**. Use it, fork it, ship it, sell it, just keep the notice.
See [LICENSE](LICENSE) for the full text.

---

<div align="center">

**Built by [♦moayaan.eth♦](https://moayaan.com)**

[![Website](https://img.shields.io/badge/moayaan.com-4f46e5?style=for-the-badge&logo=safari&logoColor=white)](https://moayaan.com)
[![GitHub](https://img.shields.io/badge/moayaan1911-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/moayaan1911)
[![X](https://img.shields.io/badge/moayaan1911-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/moayaan1911)

### 🎬 LoomLess: screen recording, simplified.

**🌐 [loomless.fun](https://loomless.fun)**

</div>

---

# 👨‍💻 About the Developer

<p align="center">
  <img src="https://emerald-dizzy-stoat-639.mypinata.cloud/ipfs/bafkreiblp6uoh274nzffbcos6d4cxql3zj7lu7z6xvkdhytbd3aqotjsh4?pinataGatewayToken=DFsUmTMRXBF_0KmYgSHbz1ipOKWFjv_rjyvxjq_vHNcdnP0KeJ64G8QQlgmhZyo8" alt="Mohammad Ayaan Siddiqui" width="200" />
</p>

Assalamualaikum guys! 🙌 This is Mohammad Ayaan Siddiqui (♦moayaan.eth♦). I’m a **Full Stack Blockchain Developer** , **Crypto Investor** and **MBA in Blockchain Management** with **2 years of experience** rocking the Web3 world! 🚀 I’ve worn many hats:

- Research Intern at a Hong Kong-based firm 🇭🇰
- Founding Engineer at a Netherlands-based firm 🇳🇱
- Full Stack Intern at a Singapore-based crypto hardware wallet firm 🇸🇬
- Blockchain Developer at a US-based Bitcoin DeFi project 🇺🇸
- PG Diploma in Blockchain Management from Cambridge International Qualifications (CIQ) 🇬🇧
- MBA in Blockchain Management from University of Studies Guglielmo Marconi, Italy 🇮🇹

Let’s connect and build something epic! Find me at [moayaan.com](https://moayaan.com) 🌐 or on [X @moayaan1911](https://x.com/moayaan1911)

