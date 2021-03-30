import { flow, pipe } from 'fp-ts/lib/function';
import * as A from 'fp-ts/ReadonlyArray';
import * as S from 'fp-ts/string';
import * as t from 'io-ts';
import * as rlp from 'rlp';


// type Value = (string | number | BN) & t.Mixed;

// interface ValueObject extends t.Props {
//   [k: string]: Value;
// }


function keys<P, T, O>(type: t.InterfaceType<P, T, O>): readonly string[] {
  return pipe(
    Object.keys(type.props),
    A.sort(S.Ord))
}


type values = (
  <P, T extends { [k: string]: any }, O>(type: t.InterfaceType<P, T, O>) => (input: T) => any[]
)

export const values: values = type => {
  const ks = keys(type);
  return obj => ks.map(k => obj[k]);
}

export type rlpEncode = (
  <P, T extends { [k: string]: any }, O>(type: t.InterfaceType<P, T, O>) => (input: T) => Buffer
)

export const rlpEncode: rlpEncode = type => flow(
  values(type),
  rlp.encode
)

export type rlpDecode = (
  <P, T, O>(type: t.InterfaceType<P, T, O>) => (buf: Buffer) => t.Validation<T>
)

export const rlpDecode: rlpDecode = type => flow(
  rlp.decode,
  xs => A.zip(xs)(keys(type)),
  Object.fromEntries,
  type.decode
)
