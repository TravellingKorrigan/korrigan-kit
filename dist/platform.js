/** True inside the Android or iOS app built with Capacitor, false in a browser. */
export function isNativeApp() {
    const cap = globalThis.Capacitor;
    return cap?.isNativePlatform?.() === true;
}
