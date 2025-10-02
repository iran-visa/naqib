module.exports = {
  appId: "com.almadina.center.management",
  productName: "مرکز تجارتی المدینه",
  extraMetadata: {
    main: "electron/main.js"
  },
  asarUnpack: ["**/*.node"],
  directories: {
    output: "dist-electron"
  },
  files: [
    "dist/**/*",
    "electron/main.js",
    {
      from: "node_modules",
      to: "node_modules",
      filter: [
        "!**/electron/**",
        "!**/electron-builder/**"
      ]
    },
    "package.json"
  ],
  extraResources: [
    {
      from: "dist-server",
      to: "server"
    },
    {
      from: "shared",
      to: "shared"
    }
  ],
  win: {
    target: {
      target: "nsis",
      arch: ["x64"]
    },
    icon: "assets/icon.png",
    artifactName: "almadina-center-management-setup.exe"
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: "مرکز تجارتی المدینه",
    installerIcon: "assets/icon.png",
    uninstallerIcon: "assets/icon.png"
  }
}