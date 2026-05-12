const express = require('express');

const users = [{
    id: 1,
    usename: "jashan",
    password: "jashan123"
},
{
    id: 2,
    usename: "harpreet",
    password: "harpreet123"
}];
const organizations = [{
    id: 1,
    title: "Jashan's Organization",
    description: "learning coding",
    admin: 1,
    members: [2]
}];
const boards = [{
    id: 1,
    title: "Jashan's Board",
    organizationId: 1,
}];
const issues = [{
    id: 1,
    title: "add dark mode",
    boardId: 1
},{
    id: 2,
    title: "add course",
    boardId: 1
}];

const app = express();
app.listen(3000);