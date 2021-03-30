import { fold } from 'fp-ts/lib/Either';
import { pipe } from 'fp-ts/lib/pipeable';
import { encode, decode, urlSafeEncode, urlSafeDecode } from 'base64'


test('encode', () => {
  const input = Buffer.from('treść 하');

  const encoded = encode(input);

  expect(encoded).toEqual('dHJlxZvEhyDtlZg=');

  pipe(decode(encoded), fold(
    e => expect(e).toBeNull(),
    v => expect(v).toEqual(input)
  ))
});

test('safe encode', () => {
  const input = Buffer.from('treść 하');

  const encoded = urlSafeEncode(input);

  expect(encoded).toEqual('dHJlxZvEhyDtlZg');

  pipe(urlSafeDecode(encoded), fold(
    e => expect(e).toBeNull(),
    v => expect(v).toEqual(input)
  ))
})

test('decode input', () => {

  pipe(decode('dHJlxZvEhyDtlZg$$$='), fold(
    e => expect(e).toEqual('Invalid input'),
    v => expect(v).toBeNull()
  ))


  pipe(urlSafeDecode('dHJlxZvEhyDtlZg='), fold(
    e => expect(e).toEqual('Invalid input'),
    v => expect(v).toBeNull()
  ))
})

