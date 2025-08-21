# Base Tauri + Svelte Application

A Tauri + Svelte + TypeScript desktop application. You may also want to rename the base_app_lib in the rust project located in Cargo.toml and main.rs.

## Prerequisites

### Required Software
- **Node.js** (version 18 or higher)
- **Rust** (latest stable version)
- **pnpm** (package manager)

### Tested Required Software Versions
- **Node.js** (v22.2.0)
- **Rust** (v1.88.0)
- **pnpm** (v10.6.4)

*Note: Node V22 is the current Active node version. V23 is in EOL phase and V24 is the Current Latest but too new to trust.*

### How to Install pnpm

**Using npm (recommended):**
```bash
npm install -g pnpm
```

**Using PowerShell (Windows):**
```powershell
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

**Using curl (macOS/Linux):**
```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

### Check Installed Versions

Verify your installations with these commands:
```bash
# Check Node.js version
node --version

# Check Rust version
rustc --version

# Check pnpm version
pnpm --version
```

### Platform-Specific Dependencies

**Windows:**
- **Microsoft Visual Studio C++ Build Tools** (required for Rust compilation)
- **WebView2 Runtime** (usually pre-installed on Windows 10/11, only needed for older Windows versions)

**macOS:**
```bash
xcode-select --install
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install build-essential webkit2gtk-4.0
```

## Installation

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd <repo-name>
```

2. **Install dependencies:**
```bash
pnpm install
```

3. **Install Rust (if not already installed):**
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

## Development

### Start Development Application
```bash
pnpm tauri dev
```

### Type Checking
```bash
pnpm check
```

### Builds Svelte Front-End
```bash
pnpm build
```

### Builds whole application and bundles it with Candle Light
```bash
pnpm tauri build
```

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Svelte](https://marketplace.visualstudio.com/items?itemName=svelte.svelte-vscode) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer).

## Project Structure

- `src/` - Svelte frontend application
- `src-tauri/` - Rust backend (Tauri)
- `static/` - Static assets
- `scripts/` - Build scripts and utilities

---

*Note: This documentation was AI-assisted to save development time and ensure comprehensive coverage of setup requirements. If anything is incorrect, raise an Issue.*