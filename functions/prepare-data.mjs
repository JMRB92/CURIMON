import {cp} from 'node:fs/promises';
await cp(new URL('../js/',import.meta.url),new URL('./game/',import.meta.url),{recursive:true});
