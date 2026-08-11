# PresencaApp

**Cross-platform attendance management mobile app** built with **React Native + Expo** and **TypeScript** — user registration, login and attendance tracking in a single codebase for **Android, iOS and Web**.

![React Native](https://img.shields.io/badge/React%20Native-0.79-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-53-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)

## Overview

PresencaApp is a **mobile-first attendance management application** designed to register users, enroll assisted members and record attendance — a common workflow for schools, NGOs and community programs. Built with a single **TypeScript** codebase running on **Android, iOS and Web** through **Expo**, with a **screen-based architecture** and modern gradient UI.

## Key Features

- **Cross-platform**: one codebase for **Android, iOS and Web** via **Expo**
- **Type-safe development** with **TypeScript** end to end
- **Multi-screen architecture**: Login, User Registration, Member Enrollment and Attendance Recording screens organized under `src/screens/`
- **Modern UI** with gradient styling (**react-native-linear-gradient**) and flexbox layouts
- **Fast development workflow** with Expo hot reload and Expo Go

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.79 + Expo SDK 53 |
| Language | TypeScript |
| UI | React Native components, Linear Gradient |
| Tooling | Babel, Expo CLI |

## Getting Started

```bash
# 1. Clone and install
git clone https://github.com/RafaelaUrtiga/presencaApp.git
cd presencaApp
npm install

# 2. Run
npm start          # Expo dev server (scan QR with Expo Go)
npm run android    # Android emulator/device
npm run ios        # iOS simulator/device
npm run web        # Web browser
```

## Project Structure

```
├── App.tsx        # App entry — screen composition
├── src/
│   └── screens/   # LoginScreen, CadastroUsuarioScreen,
│                  # CadastroAssistidoScreen, CadastroPresencaScreen
├── assets/        # Images and static resources
├── app.json       # Expo app configuration
└── tsconfig.json  # TypeScript configuration
```

## Skills Demonstrated

**Mobile development** · **React Native** · **TypeScript** · **cross-platform apps** · **screen-based UI architecture** · **authentication flows** · **form handling** · **Expo tooling**

---

📫 Feedback and contributions are welcome — feel free to open an issue.
