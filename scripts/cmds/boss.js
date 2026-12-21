const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "boss",
    aliases: ["owner", "arman"],
    version: "1.0",
    author: "Nabil Arman",
    shortDescription: "Boss information",
    longDescription: "Shows boss information",
    category: "info",
    guide: "{pn}boss"
  },

  onStart: async function ({ api, event }) {
    const msg = ` ╭━━━━━━━━━━━━━━━━━━╮
┃ 👑 𝗕𝗢𝗦𝗦 𝗜𝗡𝗙𝗢
╰━━━━━━━━━━━━━━━━━━╯
👤 𝗡𝗮𝗺𝗲 : 𝗡𝗮𝗯𝗶𝗹 𝗔𝗿𝗺𝗮𝗻
📘 𝗙𝗮𝗰𝗲𝗯𝗼𝗼𝗸 : 𝗡𝗮𝗯𝗶𝗹 𝗔𝗿𝗺𝗮𝗻
🎵 𝗧𝗶𝗸𝗧𝗼𝗸 : @𝗻𝗮𝗯𝗶𝗹.𝗮𝗿𝗺𝗮𝗻𝟴𝟬
▶️ 𝗬𝗼𝘂𝗧𝘂𝗯𝗲 : 𝗡𝗮𝗯𝗶𝗹𝗔𝗿𝗺𝗮𝗻-𝗶𝟯𝗳
╭━━━━━━━━━━━━━━━━━━╮
┃ 💙 𝗡𝗮𝗯𝗶𝗹 𝗔𝗿𝗺𝗮𝗻
┃ 👑 𝗕𝗼𝘀𝘀 𝗢𝗳 𝗧𝗵𝗲 𝗕𝗼𝘁
╰━━━━━━━━━━━━━━━━━━╯ `;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const videoPath = path.join(cacheDir, "boss.mp4");

      if (!fs.existsSync(cacheDir)) {
        fs.mkdirSync(cacheDir, { recursive: true });
      }

      const videoLink = "https://files.catbox.moe/5slvhf.png";

      const res = await axios.get(videoLink, {
        responseType: "arraybuffer"
      });

      fs.writeFileSync(videoPath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: msg,
          attachment: fs.createReadStream(videoPath)
        },
        event.threadID,
        () => {
          if (fs.existsSync(videoPath)) {
            fs.unlinkSync(videoPath);
          }
        },
        event.messageID
      );

    } catch (e) {
      api.sendMessage(
        msg,
        event.threadID,
        event.messageID
      );

      console.log("BOSS ERROR:", e.message);
    }
  }
};
