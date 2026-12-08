// What this device is: a phone or tablet (touch first, an on-screen keyboard that has emoji) or a
// computer (mouse, keyboard). The emoji picker opens as a sheet on phones and as a popup on
// computers, and only computers get an emoji button in the chat.
const touchOnly = matchMedia("(pointer: coarse)").matches && !matchMedia("(any-pointer: fine)").matches;

export const isMobile = navigator.userAgentData?.mobile || touchOnly;

// A VR headset's browser (Meta Quest, Pico, Wolvic): the page is a big window in the headset. Its
// video player works best as the browser's own (our custom controls misbehave there).
export const isHeadset = /OculusBrowser|PicoBrowser|Wolvic/.test(navigator.userAgent);
