# 🚀 ReleaseLab — React Native Mobile DevOps Project

> **A production-grade React Native Android project demonstrating real-world Mobile DevOps, environment separation, and release engineering practices used in enterprise apps.**

---

## 📌 Why this project exists

Most React Native projects stop at:
- “App runs on emulator”
- “One build for everything”
- “Manual Play Store uploads”

This project goes **beyond development** and focuses on:

- ✅ How real companies build, version, differentiate, and release mobile apps  
- ✅ How environments are handled safely (DEV / PREPROD / PROD)  
- ✅ How CI/CD & release automation foundations are designed  

This is **not a UI demo** — it is a **Mobile Release Engineering project**.

---

## 🧠 What this project demonstrates

- React Native **CLI-based** setup (not Expo)
- Android **build flavors** for environment separation
- Build-time environment injection using **BuildConfig**
- Proper **versionName / versionCode** handling
- Physical device testing (no emulator dependency)
- Foundation for **Fastlane + CI/CD + Play Store automation**

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Mobile Framework | React Native (CLI) |
| Language | TypeScript |
| Android Build | Gradle |
| Environment Handling | Android Product Flavors |
| Version Exposure | react-native-device-info |
| Runtime | Hermes |
| Device | Physical Android device |
| DevOps Focus | CI-ready architecture |

---

## 🧩 Project Architecture

```
ReleaseLab
├── App.tsx                  # Displays version & environment
├── package.json             # Single source of app version
├── android/
│   ├── app/
│   │   ├── build.gradle     # Flavors, BuildConfig, versioning
│   │   └── src/
│   ├── build.gradle
│   └── local.properties     # Android SDK path (CI-friendly)
└── README.md
```

---

## 🌍 Environment Strategy (Core Concept)

### Environments are **build-time**, not runtime

This project uses **Android Product Flavors** as the **single source of truth**.

| Flavor | Environment | Purpose |
|---|---|---|
| dev | DEV | Developer testing |
| staging | PREPROD | QA / UAT |
| prod | PROD | Production users |

Each flavor produces a **different APK/AAB**.

---

## 🔐 Why flavors (and not JS env toggles)?

❌ JS-only environment flags  
❌ Manual environment switching  
❌ One APK hitting multiple backends  

✅ Build-time safety  
✅ CI/CD compatibility  
✅ Play Store track mapping  
✅ Zero chance of DEV config reaching PROD  

> **If an environment change requires rebuilding the app, it MUST be a flavor.**

---

## ⚙️ Android Flavor Configuration

Defined in `android/app/build.gradle`:

```gradle
flavorDimensions "env"

productFlavors {
    dev {
        dimension "env"
        applicationIdSuffix ".dev"
        versionNameSuffix "-dev"
        buildConfigField "String", "ENVIRONMENT", ""DEV""
    }

    staging {
        dimension "env"
        applicationIdSuffix ".staging"
        versionNameSuffix "-staging"
        buildConfigField "String", "ENVIRONMENT", ""PREPROD""
    }

    prod {
        dimension "env"
        buildConfigField "String", "ENVIRONMENT", ""PROD""
    }
}
```

---

## 🧠 How the app knows its environment

1. Gradle generates `BuildConfig` per flavor  
2. `ENVIRONMENT` is injected at **build time**  
3. React Native reads it at runtime  
4. UI displays the active environment  

No guessing. No toggles. No runtime hacks.

---

## 🔢 Versioning Strategy

### Single source of truth
- Version is defined in `package.json`

### Gradle reads version dynamically
```gradle
def appVersion = getAppVersion()
versionName appVersion
```

### React Native reads version at runtime
Using:
```ts
react-native-device-info
```

---

## ▶️ Running the app locally

### Prerequisites
- Node.js (LTS)
- Java 17 (OpenJDK)
- Android SDK
- Physical Android device
- Wireless ADB or USB debugging enabled

---

### Run DEV flavor
```bash
npx react-native run-android --mode=devDebug
```

### Run PREPROD flavor
```bash
npx react-native run-android --mode=stagingDebug
```

### Run PROD (debug)
```bash
npx react-native run-android --mode=prodDebug
```

> ⚠️ New React Native CLI uses `--mode`, not `--variant`.

---

## 📱 What you’ll see in the app

```
ReleaseLab
Environment: DEV
Version: 1.0.0 (100)
```

This confirms:
- Correct flavor
- Correct environment
- Correct version metadata

---

## 🧪 Development vs Production behavior

| Aspect | Development | Production |
|---|---|---|
| JS source | Metro (Laptop) | Bundled in APK |
| Debugging | Enabled | Disabled |
| Env switching | Build-time | Locked |
| External links | Laptop browser | Phone browser |
| CI relevance | Optional | Mandatory |

---

## 🚦 CI/CD Readiness

This project is **intentionally structured** to plug directly into CI/CD.

### Example future mapping

| Branch | Flavor | Play Store Track |
|---|---|---|
| develop | dev | Internal testing |
| staging | staging | Closed testing |
| main | prod | Production |

---

## 🔜 Planned Enhancements

- API base URLs per flavor  
- Separate signing configs  
- Release AAB generation  
- Fastlane lanes (`dev`, `staging`, `prod`)  
- GitHub Actions CI pipeline  
- Play Store automated uploads  

---

## 🧠 Key Takeaways

- **Developers write code**
- **Build systems decide environments**
- **CI/CD owns releases**
- **Flavors are mandatory for real apps**

This project reflects **how production React Native apps are actually built and released**.

---

## 🏁 Final Interview-Ready Summary

> “This project uses Android flavors to define DEV, PREPROD, and PROD environments, exposes them via BuildConfig, consumes them in React Native, and is structured for Fastlane and CI/CD-driven Play Store releases.”
