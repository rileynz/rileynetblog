declare module 'write-good' {
  export default function writeGood(text: string): Array<{reason: string, index: number, offset: number}>;
}
