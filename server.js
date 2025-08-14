const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

async function startServer() {
    const app = express();
    const students =[
                    { id: "1", name: "Alice", age: 20 ,teacher:{id:"1"}},
                    { id: "2", name: "Bob", age: 22 ,teacher:{id:"2"}}
                ]
                const teacher = [
                    { id: "1", name: "Mr. Smith", subject: "Math" },
                    { id: "2", name: "Ms. Johnson", subject: "English" }
                ]
    const server = new ApolloServer({
        typeDefs: `
            type Student {
                id: ID!
                name: String!
                teacher: Teacher
            }
            type Query {
                getAllStd: [Student],
                getAllTeacher: [Teacher]
            }
            type Teacher {
                id: ID!
                name: String!
            }
        `,
        resolvers: {
            Query: {
                getAllStd: () => students,
                getAllTeacher: () => teacher,
            },
            Student:{
                teacher:(mother)=>{
                    return teacher.find(teacher => teacher.id === mother.teacher.id)
                }
            }
        }
    });

    await server.start();

    // Apply middleware to the entire app first
    app.use(cors());
    app.use(bodyParser.json());

    // Then apply Apollo Server middleware
    app.use(
        '/graphql',
        expressMiddleware(server)
    );

    app.listen(3000, () => {
        console.log('Server is running on http://localhost:3000/graphql');
    });
}

startServer();