const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "owner",
    version: "1.4.0",
    author: "Nabil Arman",
    role: 0,
    shortDescription: "Owner information with image",
    longDescription: "Shows bot owner information with picture",
    category: "Information",
    guide: "{pn}owner"
  },

  onStart: async function ({ api, event }) {

    const ownerText = `╭─ 👑 Oᴡɴᴇʀ Iɴғᴏ 👑 ─╮
│ 👤 Nᴀᴍᴇ : Nᴀʙɪʟ Aʀᴍᴀɴ
│ 🧸 Nɪᴄᴋ : Aʀᴍᴀɴ
│ 🎂 Aɢᴇ : 20
│ 💘 Rᴇʟᴀᴛɪᴏɴ : Sɪɴɢʟᴇ
│ 🎓 Pʀᴏғᴇssɪᴏɴ : Sᴛᴜᴅᴇɴᴛ
│ 📚 Eᴅᴜᴄᴀᴛɪᴏɴ : Honours 2nd Year or 3rd Year
│ 🏡 Lᴏᴄᴀᴛɪᴏɴ : Cʜɪᴛᴛᴀɢᴏɴɢ
├─ 🔗 Cᴏɴᴛᴀᴄᴛ ─╮
│ 📘 Facebook : Nabil Arman
│ 🎵 TikTok : @nabil.arman80
│ ▶️ YouTube : NabilArman-i3f
╰────────────────╯`;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const imgPath = path.join(cacheDir, "owner.png");

      if (!fs.existsSync(cacheDir)) {
        fs.mkdirSync(cacheDir, { recursive: true });
      }

      const imgLink = "https://files.catbox.moe/7w72k9.png";

      const res = await axios.get(imgLink, {
        responseType: "arraybuffer"
      });

      fs.writeFileSync(imgPath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: ownerText,
          attachment: fs.createReadStream(imgPath)
        },
        event.threadID,
        () => {
          if (fs.existsSync(imgPath)) {
            fs.unlinkSync(imgPath);
          }
        },
        event.messageID
      );

    } catch (e) {
      api.sendMessage(
        ownerText,
        event.threadID,
        event.messageID
      );

      console.log("OWNER ERROR:", e.message);
    }
  }
};
