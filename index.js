//ES module syntax
import {get_encoding} from 'tiktoken';

//Token Id -> token
//ex: 904 (token key) -> hello (token id)
const encoding = get_encoding('cl100k_base');
const tokens = encoding.encode('hello world. first token test'); // [904, 338]
console.log(tokens);