#!/usr/bin/env node

var days = require("./days.js");
var flag;

if (process.argv[2]) flag = process.argv[2];
if (process.argv[2] || process.argv[2] == '-a') {
    // list all
} else {
    // list single
}

console.log('Today\'s date is ' + days.todaysDate());

console.log('Today is ' + days.today(flag) + '!');
