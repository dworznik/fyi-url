import BN from 'bn.js';

declare module 'rlp' {

  // eslint-disable-next-line no-use-before-define
  export type Input = Buffer | string | number | bigint | Uint8Array | BN | List | null;

  export type List = Array<Input>

  export interface Decoded {
    data: Buffer | Buffer[];
    remainder: Buffer;
  }

  export function encode(input: Input): Buffer;
  export function decode(input: Buffer, stream?: boolean): Buffer[];

}
