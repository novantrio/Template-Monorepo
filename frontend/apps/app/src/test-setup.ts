/**
 * Setup file untuk Jest pada Angular
 * Menggunakan jest-preset-angular untuk menginisialisasi environment pengujian.
 */
import 'jest-preset-angular/setup-jest';

// Optional: mock browser APIs yang sering dipakai dalam komponen
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {}, // deprecated
    removeListener: () => {}, // deprecated
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true
  }),
});