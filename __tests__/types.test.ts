import { fold } from 'fp-ts/lib/Either';
import { pipe } from 'fp-ts/lib/pipeable';
import { NumberFromBuffer, BigNumberFromBuffer, StringFromBuffer } from 'types';
import BN from 'bn.js';


test('NumberFromBuffer decode', () => {
  pipe(
    NumberFromBuffer.decode(new BN(2048).toBuffer()),
    fold(
      e => expect(e).toBeNull(),
      v => expect(v).toEqual(2048)
    )
  );
});
test('NumberFromBuffer decode too big', () => {
  pipe(
    NumberFromBuffer.decode(new BN('1000000000000000000000000000').toBuffer()),
    fold(
      e => expect(e[0].message).toEqual('Number too big'),
      v => expect(v).toBeNull()
    )
  );
});

test('NumberFromBuffer encode', () => {
  expect(NumberFromBuffer.encode(2048)).toEqual(new BN(2048).toBuffer());
});

test('BigNumberFromBuffer decode', () => {
  pipe(
    BigNumberFromBuffer.decode(new BN(2048).toBuffer()),
    fold(
      e => expect(e).toBeNull(),
      v => expect(v.eq(new BN(2048))).toBeTruthy()
    )
  );
});

test('BigNumberFromBuffer decode big', () => {
  pipe(
    BigNumberFromBuffer.decode(new BN('100000000000000000000000000000000000000000000000000000000000').toBuffer()),
    fold(
      e => expect(e).toBeNull(),
      v => expect(v.eq(new BN('100000000000000000000000000000000000000000000000000000000000'))).toBeTruthy()
    )
  );
});

test('BigNumberFromBuffer encode', () => {
  expect(BigNumberFromBuffer.encode(new BN('100000000000000000000000000000000000000000000000000000000000')))
    .toEqual(new BN('100000000000000000000000000000000000000000000000000000000000').toBuffer());
});

test('StringFromBuffer decode', () => {
  pipe(
    StringFromBuffer.decode(Buffer.from('test string')),
    fold(
      e => expect(e).toBeNull(),
      v => expect(v).toEqual('test string')
    )
  );
});

test('StringFromBuffer encode', () => {
  expect(StringFromBuffer.encode('test string')).toEqual(Buffer.from('test string'));
});

