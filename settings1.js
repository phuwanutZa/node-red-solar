module.exports = {
  // Port ที่ Node-RED จะรัน (Render จะส่งเข้ามาใน $PORT)
  uiPort: process.env.PORT || 3000,

  // ให้ Node-RED เก็บไฟล์ใน ./data
  userDir: "./data",

  // ชื่อไฟล์ flow (จะสร้างอัตโนมัติถ้าไม่มี)
  flowFile: "flows.json",
  flowFilePretty: true,

  logging: {
    console: {
      level: "info",
      metrics: false,
      audit: false
    }
  },

  editorTheme: {
    projects: {
      enabled: false
    }
  },

  // root ของ http node
  httpNodeRoot: "/",
  functionGlobalContext: {}
}
