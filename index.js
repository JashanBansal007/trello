const express = require('express');
const jwt = require("jsonwebtoken");
const{authMiddleware} = require("./middleware");

const USERS_ID = 1;
const ORGANIZATIONS_ID = 1;
const BOARDS_ID = 1;
const ISSUES_ID = 1;


const USERS = [{
    id: 1,
    usename: "jashan",
    password: "jashan123"
},
{
    id: 2,
    usename: "harpreet",
    password: "harpreet123"
}];
const ORGANIZATIONS = [{
    id: 1,
    title: "Jashan's Organization",
    description: "learning coding",
    admin: 1,
    members: [2]
}];
const BOARDS = [{
    id: 1,
    title: "Jashan's Board",
    organizationId: 1,
}];
const ISSUES = [{
    id: 1,
    title: "add dark mode",
    boardId: 1,
    state: "In_Progress"
},{
    id: 2,
    title: "add course",
    boardId: 1,
    state: "Done"
}];

//CRETE

const app = express();
app.use(express.json());
app.listen(3000);

app.post("/signup", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = USERS.find(u => u.username === username)
    if(userExists){
        res.status(411).json({
            message: "user of thos username already exists"
        })
        return;
    }

    USERS.push({
        username,
        password,
        id: USERS_ID++
    })

    res.json({
        message: "user signed up successfully"
    })
})

app.post("/signin" , (req,res) =>{
    const username = req.body.username;
    const password = req.body.password;

    const userExists = USERS.find(u => u.username === username && u.password === password)
    if(!userExists)({
        message: "invalid username or password"
    })

    const token = jwt.sign({
        userId: userExists.id
    }, "company_password")
    res.json({
        token
    })
})

app.post("/organizations",authMiddleware, (req,res) => {
    const userId = req.userId;
    ORGANIZATIONS.push({
        id: ORGANIZATIONS_ID++,
        title: req.body.title,
        description: req.body.description,
        admin: userId,
        members: []
    })

    res.json({
        message: "organization created successfully",
        id: ORGANIZATIONS_ID - 1
    })
})

app.post("/add-member-to-board" ,authMiddleware, (req,res) =>{
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUserUsername = req.body.memberUserUsername;

    const organization = ORGANIZATIONS.find(o => o.id === organizationId);
    if(!organization || organization.admin !== userId){
        res.status(401).json({
            message: "either organization does not exist or you are not the admin of the organization"

        })
        return;
    }

    const memberUser = USERS.find(u => u.username === memberUserUsername);

    if(!memberUser){
        res.status(404).json({
            message: "user with the given username does not exist"
        })
        return;
    }

    organization.members.push(memberUser.id);

    res.json({
        message: "member added successfully"
    })
})

app.post("/board" , (req,res) => {

})

app.post("/issue" , (req,res) => {

})

//READ

app.get("/organizations" ,authMiddleware, (req,res) =>{
    const userId = req.userId;
    const organizationId = parseInt(req.query.organizationId);

    const organization = ORGANIZATIONS.find(o => o.id === organizationId);
    if(!organization || organization.admin !== userId){
        res.status(401).json({
            message: "either organization does not exist or you are not the admin of the organization"

        })
        return;
    }

    res.json({
        organization: {
            ...organization,
            members: organization.members.map(memberId =>{
                const user = USERS.find(user => user.id === memberId);
                return {
                    id: user.id,
                    username: user.username
                }
            })
        }
    })
})

app.get("/boards" , (req,res) =>{

})

app.get("/issues" , (req,res) => {

})

app.get("/members" , (req,res) => {

})

app.put("/issues" , (req,res) =>{

})
// bug
app.delete("/members" ,(req,res) =>{
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUserUsername = req.body.memberUserUsername;

    const organization = ORGANIZATIONS.find(o => o.id === organizationId);
    if(!organization || organization.admin !== userId){
        res.status(401).json({
            message: "either organization does not exist or you are not the admin of the organization"

        })
        return;
    }

    const memberUser = USERS.find(u => u.username === memberUserUsername);

    if(!memberUser){
        res.status(404).json({
            message: "user with the given username does not exist"
        })
        return;
    }

    organization.members = organization.members.filter(user => user.id !== memberUser.id);

    res.json({
        message: "member added successfully"
    })
})
