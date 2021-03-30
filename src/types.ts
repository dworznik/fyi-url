import BN from 'bn.js';
import * as t from 'io-ts';

const isBuffer = (u: unknown): u is Buffer => u instanceof Buffer;

export const StringFromBuffer = new t.Type<string, Buffer, unknown>(
  'StringFromBuffer',
  (u): u is string => u instanceof String,
  (u, c) => isBuffer(u) ? t.success(u.toString()) : t.failure(u, c), // TODO encoding
  a => Buffer.from(a)
);

export const NumberFromBuffer = new t.Type<number, Buffer, unknown>(
  'NumberFromBuffer',
  (u): u is number => u instanceof Number,
  (u, c) => {
    if (!isBuffer(u)) {
      return t.failure(u, c, 'Input is not a buffer');
    }
    const big = new BN(u);
    if (big.gt(new BN(Number.MAX_SAFE_INTEGER))) {
      return t.failure(u, c, 'Number too big');
    }
    return t.success(big.toNumber());
  },
  a => new BN(a).toBuffer()
);

export const BigNumberFromBuffer = new t.Type<BN, Buffer, unknown>(
  'BigNumberFromBuffer',
  (u): u is BN => u instanceof BN,
  (u, c) => {
    if (!isBuffer(u)) {
      return t.failure(u, c, 'Input is not a buffer');
    }
    return t.success(new BN(u));
  },
  a => a.toBuffer()
);

export const BytesFromBuffer = new t.Type<string, Buffer, unknown>(
  'BytesFromBuffer',
  (u): u is string => u instanceof String,
  (u, c) => isBuffer(u) ? t.success(u.toString()) : t.failure(u, c), // TODO encoding
  a => Buffer.from(a)
);

// export const EthAddressFromBuffer = new t.Type<string, Buffer, unknown>(
//   'EthAddressFromBuffer',
//   (u): u is string => u instanceof String,
//   (u, c) => isBuffer(u) ? t.success(u.toString()) : t.failure(u, c), // TODO encoding
//   a => Buffer.from(a)
// );

