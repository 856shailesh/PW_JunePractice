import fs from "fs";
import { parse } from 'csv-parse/sync'

export class CsvHelper {
    //Notice static method, so we can call this method without creating an object of this class
    //utf-8 : encoding type, so that we can read the file properly
    static readCsv(filePath: string): Record<string, string>[] {
        return parse(fs.readFileSync(filePath, "utf-8"), {
            columns: true, // consider first row as header . if not provided will consider as data
            skip_empty_lines: true, // skip empty lines in csv file
            trim: true,
        }) as Record<string, string>[]; //aliasing the return type to Record<string,string>[]
        // so that we can use it in our test cases
    }
}