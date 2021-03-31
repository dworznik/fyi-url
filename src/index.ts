import { urlSafeDecode, urlSafeEncode } from 'base64';
import { rlpDecode, rlpEncode } from 'coder';
import { chain, fold, right } from 'fp-ts/lib/Either';
import { flow } from 'fp-ts/lib/function';
import * as t from 'io-ts';

export type encode = (
  <P, T extends { [k: string]: any }, O>(type: t.InterfaceType<P, T, O>) => (input: T) => string
);

export const encode: encode = type => flow(
  rlpEncode(type),
  urlSafeEncode
);

export type decode = (
  <P, T extends { [k: string]: any }, O>(type: t.InterfaceType<P, T, O>) => (input: string) => t.Validation<T>
);


export const decode: decode = type => flow(
  urlSafeDecode,
  fold(
    e => right(Buffer.from('')),
    v => right(v)
  ), // TODO: convert string to ValidationError, now just let io-ts fail on the empty buffer
  chain(rlpDecode(type))
)

export * from 'types';
export * from 'coder';
export * from 'base64'
