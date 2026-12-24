/* 강의자료 잠금: AES-256-GCM, 암호에서 PBKDF2-SHA256으로 열쇠를 만듦
   파일 구조: salt 16바이트 + iv 12바이트 + 암호문(파일명 길이 2바이트 + 파일명 + 내용) */
const Lock = {
  async key(password, salt) {
    const raw = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 }, raw, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  },
  async close(name, buffer, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const title = new TextEncoder().encode(name.normalize("NFC"));
    const plain = new Uint8Array(2 + title.length + buffer.byteLength);
    plain.set([title.length >> 8, title.length & 255]);
    plain.set(title, 2);
    plain.set(new Uint8Array(buffer), 2 + title.length);
    return new Blob([salt, iv, await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await this.key(password, salt), plain)]);
  },
  async open(buffer, password) {
    const b = new Uint8Array(buffer), iv = b.slice(16, 28);
    const plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, await this.key(password, b.slice(0, 16)), b.slice(28)));
    const n = plain[0] * 256 + plain[1];
    return { name: new TextDecoder().decode(plain.slice(2, 2 + n)), data: plain.slice(2 + n) };
  }
};
