import { Controller , Post , Body } from '@nestjs/common';
import type { AesDecrypt , AesEncrypt } from './dto/aes.dto';
import * as CryptoJs from "crypto-js";

@Controller('aes')
export class AesController {

    @Post('encrypt')
    aes_encrypt(@Body() req : AesEncrypt) {
        const encrypted_text = CryptoJs.AES.encrypt(req.text , req.secret_key).toString();

        return({"result" : encrypted_text})

    }

    @Post('decrypt')
    aes_decrypt(@Body() req : AesDecrypt) {
        const decrypted_text = CryptoJs.AES.decrypt(req.encrypted_text , req.secret_key).toString(CryptoJs.enc.Utf8);

        return({"result" : decrypted_text})

    }

}
