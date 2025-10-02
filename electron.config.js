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
  linux: {
    icon: "assets/icon.png",
    category: "Office",
    target: [
      {
        target: "AppImage",
        arch: ["x64", "arm64"]
      },
      {
        target: "deb",
        arch: ["x64", "arm64"]
      },
      {
        target: "rpm", 
        arch: ["x64", "arm64"]
      },
      {
        target: "tar.xz",
        arch: ["x64", "arm64"]
      }
    ]
  },
  win: {
    target: [
      {
        target: "nsis",
        arch: ["x64", "ia32"]
      },
      {
        target: "portable",
        arch: ["x64", "ia32"]
      },
      {
        target: "zip",
        arch: ["x64", "ia32"]
      }
    ],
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
  },
  portable: {
    artifactName: "almadina-center-management-${version}-portable.${ext}"
  },
  appImage: {
    artifactName: "almadina-center-management-${version}.${ext}"
  },
  deb: {
    artifactName: "almadina-center-management_${version}_${arch}.${ext}"
  },
  rpm: {
    artifactName: "almadina-center-management-${version}.${arch}.${ext}"
  }
}