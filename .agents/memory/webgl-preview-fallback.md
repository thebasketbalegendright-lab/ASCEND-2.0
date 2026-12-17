---
name: WebGL preview fallback
description: Why interactive WebGL scenes must not assume the automated Replit preview browser can create a GPU context.
---

Interactive Three.js experiences should detect WebGL support before mounting the renderer and provide a non-crashing fallback when no context is available.

**Why:** Replit's automated headless screenshot browser can fail to create a WebGL context even when normal user browsers support the same scene; mounting the renderer unconditionally can blank the entire page during validation.

**How to apply:** Keep the actual WebGL experience for supported browsers, but gate renderer creation and preserve the surrounding interface with a lightweight fallback for unsupported or headless environments.