import BN from 'bn.js';
import { fold } from 'fp-ts/lib/Either';
import { pipe } from 'fp-ts/lib/pipeable';
import { encode, decode } from 'index';
import * as t from 'io-ts';
import { BigNumberFromBuffer, NumberFromBuffer, StringFromBuffer } from 'types';

test('encode', () => {

  const Data = t.type({
    stringField: StringFromBuffer,
    numberField: NumberFromBuffer,
    bnField: BigNumberFromBuffer
  });

  type Data = t.TypeOf<typeof Data>;

  const input: Data = {
    stringField: 'test string',
    numberField: 42,
    bnField: new BN('99999999900000000000000')
  };

  const encoded = encode(Data)(input);

  pipe(decode(Data)(encoded),
    fold(
      e => expect(e).toBeNull(),
      v => {
        expect(v.stringField).toEqual('test string');
        expect(v.numberField).toEqual(42);
        expect(v.bnField.eq(new BN('99999999900000000000000'))).toBeTruthy();
      }

    ))
});


test('decode invalid base64', () => {

  const Data = t.type({
    stringField: StringFromBuffer,
    numberField: NumberFromBuffer,
    bnField: BigNumberFromBuffer
  });

  type Data = t.TypeOf<typeof Data>;

  const encoded = '$$$$2IoVLQLHhlfmBcAAKot0ZXN0IHN0cmluZw';

  pipe(decode(Data)(encoded),
    fold(
      e => expect(e.length).toEqual(3), // All 3 fields failed
      v => expect(v).toBeNull()

    ));
})


