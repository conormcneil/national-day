#!/usr/bin/env node

var days = require("./days.js");
var flag;

if (process.argv[2]) flag = process.argv[2];

var nd = days.today(flag);

if (nd.length > 1) {
    // log all days on each new line
    console.log('Today is:');
    for (var i = 0; i < nd.length; i++) {
        console.log('    + ' + nd[i]);
    };
} else {
    // log just one day
    console.log('Today is ' + days.today(flag) + '!');
}
