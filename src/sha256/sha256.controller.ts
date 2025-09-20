import { Controller, Post , Body } from '@nestjs/common';
import SHA256 from 'crypto-js/sha256';
import type { sha256Body } from './dto/sha256.tdo';


@Controller('sha256')
export class Sha256Controller {

    @Post()
    sha_test(@Body() req : sha256Body) : Object {
        return {"result" : SHA256(req.text).toString()}
    }

}
