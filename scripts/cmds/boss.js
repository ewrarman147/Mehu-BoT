
const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "boss",
    aliases: ["owner", "Rushan"],
    version: "1.0",
    author: "𝐑𝐮𝐬𝐡𝐚𝐧 𝐤𝐡𝐚𝐧",
    shortDescription: "Boss information",
    longDescription: "Shows boss information",
    category: "info",
    guide: "{pn}boss"
  },

  onStart: async function ({ api, event }) {
    const msg = `╔━━━━━━━━━━━━━━━━━━╗
┃ 👑 𝗕𝗢𝗦𝗦 𝗜𝗡𝗙𝗢
╚━━━━━━━━━━━━━━━━━━╝
👤 𝗡𝗮𝗺𝗲 : 𝐑𝐮𝐬𝐡𝐚𝐧 𝐤𝐡𝐚𝐧
📘 𝗙𝗮𝗰𝗲𝗯𝗼𝗼𝗸 : 𝐓𝐚𝐧𝐯𝐢𝐫 𝐤𝐡𝐚𝐧
🎵 𝗧𝗶𝗸𝗧𝗼𝗸 : @𝐥𝐢𝐣𝐚 𝐡𝐮𝐛𝐛𝐲
▶️ 𝗬𝗼𝘂𝗧𝘂𝗯𝗲 : 𝐤𝐡𝐚𝐧 𝐭𝐚𝐬𝐡𝐫𝐢𝐟 𝐪5𝐠
╔━━━━━━━━━━━━━━━━━━╗
┃ 👑 𝐑𝐮𝐬𝐡𝐚𝐧 𝐤𝐡𝐚𝐧
┃ 👑 𝗕𝗼𝘀𝘀 𝗢𝗳 𝗧𝗵𝗲 𝗕𝗼𝘁
╚━━━━━━━━━━━━━━━━━━╝`;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const imagePath = path.join(cacheDir, "boss.png");

      if (!fs.existsSync(cacheDir)) {
        fs.mkdirSync(cacheDir, { recursive: true });
      }

      const imageLink = "https://files.catbox.moe/5slvhf.png";

      const res = await axios.get(imageLink, {
        responseType: "arraybuffer"
      });

      fs.writeFileSync(imagePath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: msg,
          attachment: fs.createReadStream(imagePath)
        },
        event.threadID,
        () => {
          if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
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
