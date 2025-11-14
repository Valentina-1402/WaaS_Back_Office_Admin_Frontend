import { JSEncrypt } from "jsencrypt";

class RsaHelper {
  static embeddlyRsaEncrypt(data: string, publicKey = "") {
    try {
      const rsaPublickey = `-----BEGIN PUBLIC KEY-----
  MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAx55Wws58iVEobh/ZeFsR
  sLJJfSzcivxLQyKNKILfme+sA6+bKDC2gXiNyEp8378d/atC9uPH062t6S2rw1AO
  P8xlZwSOSHgzE5m2fykyxCN9J+ZT6XMwola2iOLVPWz4DTlFvhFuawMb8S33eYl/
  fS7YUaZCIcS9K+z3sm65ZR5gwqA8rmpSnEuVpyDcBoGEsvNM7LdDeft97w+bxUgS
  y12U/jCft/AzI0JSGFnCdpDewVyFB/wu2TkGL6j9fvZFC89/MwqM5KXhc6tXr8p9
  K7dgrmJeHdRhZiJx/FZPzLF7MBydt066o0RAbVOXqaAML067h4uxeHe6AccLe190
  WwIDAQAB
  -----END PUBLIC KEY-----`;

      publicKey = publicKey || rsaPublickey;

      const encrypt = new JSEncrypt();
      encrypt.setPublicKey(publicKey);

      const encrypted = encrypt.encrypt(data);
      if (!encrypted) {
        throw new Error("Encryption failed");
      }

      return encrypted;
    } catch (error) {
      throw new Error(
        `RSA encryption failed: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }
}

export default RsaHelper;
