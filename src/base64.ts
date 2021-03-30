import { Either, left, right } from 'fp-ts/lib/Either';
import { Base64 } from 'js-base64';


type Base64 = string;
type UrlSafeBase64 = string;

export const isBase64 = (str: string): str is Base64 => /^[A-Za-z0-9+/]*[=]{0,2}$/.test(str);

export const isUrlSafeBase64 = (str: string): str is UrlSafeBase64 => /^[A-Za-z0-9_-]*$/.test(str);

export const encode = (buf: Buffer): string => Base64.fromUint8Array(new Uint8Array(buf));

export const decode = (str: UrlSafeBase64): Either<string, Buffer> => isBase64(str) ? right(Buffer.from(Base64.toUint8Array(str))) : left('Invalid input');

export const urlSafeEncode = (buf: Buffer): string => Base64.fromUint8Array(new Uint8Array(buf), true);

export const urlSafeDecode = (str: UrlSafeBase64): Either<string, Buffer> => isUrlSafeBase64(str) ? right(Buffer.from(Base64.toUint8Array(str))) : left('Invalid input');
