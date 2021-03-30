import BN from 'bn.js';
import { BigNumberFromBuffer, NumberFromBuffer, StringFromBuffer } from 'types';
import { fold } from 'fp-ts/lib/Either';
import { pipe } from 'fp-ts/lib/pipeable';
import * as t from 'io-ts';
import { rlpDecode, rlpEncode, values } from 'coder';


const Test = t.type({
  str: StringFromBuffer,
  num: NumberFromBuffer,
  big: BigNumberFromBuffer
});

// type TestType = t.TypeOf<typeof Test>

test('values', () => {
  const vals = values(Test);
  const vs = vals({ num: 42, str: 'test string', big: new BN(10) });
  expect(vs).toEqual([new BN(10), 42, 'test string'])

})

test('encode/decode', () => {
  const input = { num: 42, str: 'test string', big: new BN(10) };
  const dupa = rlpEncode(Test)
  const serialized = dupa(input);

  pipe(
    rlpDecode(Test)(serialized),
    fold(
      e => expect(e).toBeNull(),
      v => {
        expect(v.num).toEqual(42);
        expect(v.str).toEqual('test string');
        expect(v.big.eq(new BN(10))).toBeTruthy();
      }
    )
  );
})
