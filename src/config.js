import dotenv from 'dotenv';
dotenv.config();

export const config = {
    outputJson: process.env.OUTPUT_JSON || './data/ouput.json',
    outputCsv: process.env.OUTPUT_CSV || './data/ouput.csv',
};