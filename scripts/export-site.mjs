// Copy Next's export to the ChatGPT Sites hosting directory.
import {cpSync,rmSync} from "node:fs";
rmSync("dist",{recursive:true,force:true});
cpSync("out","dist",{recursive:true});
