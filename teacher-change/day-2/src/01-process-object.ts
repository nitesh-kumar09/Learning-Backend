// env variables
// command line arguements
// exit code
// process lifecycle events

// It read backet port from env fil
// read secrets - db urls, api keys, passowrd, google auth secret
// read CLI arguements in scripts

// process.env

import process from "node:process";

// dotenv => understand later.

const nodeEnv = process.env.NODE_ENV ?? "development";

// process.env values are always string or undefined.

const port = Number(process.env.PORT ?? 3000);

/** 
 * Node.js exposes command-line arguments as the process.argv array
 
 process.argv[]

 argv[0] => where index 0 is the Node executable path

 argv[1] => index 1 is the script path

 argv[2] => index 2 onward are user-supplied arguments. ⁠

 */
