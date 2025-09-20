export interface AesEncrypt {
    text : string,
    secret_key : string
}

export interface AesDecrypt {
    encrypted_text : string,
    secret_key : string
}