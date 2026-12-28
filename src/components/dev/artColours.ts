/*
 * The colours of the block pictures in both looks. A picture names a colour by its dark shade, var(--a-2c396b); here is the light shade
 * that takes its place: faces turn pale, lines and the words on them turn dark. A colour that is the same in both stays plain in the picture.
 */
const LIGHTER: Record<string, string> = {
  "e3ebfe": "ffffff",
  "05060a": "dde2ec", "060b28": "8fa2d9", "070c2a": "8799d0", "08090a": "ffffff", "0a0c13": "ffffff", "0b0e1f": "b3bfda", "0b0f22": "bcc8e2", "0b1030": "dfe7fb",
  "0b1340": "9fb1e2", "0d1124": "e2e9f9", "0d1228": "7d90c9", "0f1a52": "c3cff0", "10183a": "8fa2da", "10183f": "859ad6", "111732": "cfd8ec", "12151f": "ffffff",
  "121835": "98abd8", "121a3c": "3f5296", "141a34": "c6d0e8", "150f33": "3a2c78", "162975": "7a90d4", "171d3b": "bcc8e4", "18204a": "6a80c4", "18235a": "98abe2",
  "1a2140": "e6ebf7", "1a2347": "b1c0e6", "1b2250": "e4e2f8", "1b2447": "8396cc", "1c2136": "e3e7f0", "22346f": "5a70b8", "223ba6": "93a8e6", "232c4e": "5570bd",
  "232e50": "8397cc", "24315f": "a9b9e4", "262b3c": "dfe3ec", "26305c": "d8e0f3", "26325c": "a9b9e4", "26357e": "b5c4f0", "2a3666": "7b90cf", "2a429c": "5570bd",
  "2b3763": "8093c9", "2b4085": "6f88cf", "2c396b": "d3ddf6", "2c3a72": "7d93d6", "2c4696": "6f8bdc", "2f3b70": "e6ecfa", "2f3d6e": "b4c3ea", "33266d": "5b46ac",
  "3559c8": "9db3f5", "36446e": "9fb1df", "3a4160": "b0b8cc", "3a4a82": "c0cdf0", "3a5be0": "c5d2fa", "40589f": "c3d0f2", "46558a": "9fb0de", "4a5272": "b9c0d2",
  "4a5b92": "7389c8", "4a62ad": "8ea2de", "53648f": "c4d0f1", "54659c": "7d93d6", "5871bd": "9db2ec", "7488c4": "2c4490", "7d8bb8": "dfe5f5", "7d9ff5": "a9bff8",
  "83a0ee": "cfdbfb", "8e95a8": "626873", "8f9bbd": "66718f", "8fa2d4": "5a6a9c", "a5c0ff": "4a62b5", "c3b3ff": "7a63cc", "c4d0ee": "3f5bb5", "c9d8ff": "3f5bb5",
  "dfe7ff": "1f2c55", "ededef": "1c2440", "f2f3f8": "1c2440", "f8faff": "3f5bb5", "fefefe": "5673cf", "ff9c9c": "cc4a52",
};
const GROUNDS: [string, string, string][] = [["1", "#151a2b", "#e9eef9"], ["2", "#181b26", "#eef0f7"], ["3", "#12151f", "#eceff7"], ["4", "#141725", "#e7ecf8"], ["5", "#17161f", "#eae9f6"]];

export const ART_DARK = { "--art-line": "154 185 255", ...Object.fromEntries([...Object.keys(LIGHTER).map((k) => [`--a-${k}`, `#${k}`]), ...GROUNDS.map(([n, dark]) => [`--g-${n}`, dark])]) };
export const ART_LIGHT = { "--art-line": "70 98 184", ...Object.fromEntries([...Object.entries(LIGHTER).map(([k, v]) => [`--a-${k}`, `#${v}`]), ...GROUNDS.map(([n, , light]) => [`--g-${n}`, light])]) };
