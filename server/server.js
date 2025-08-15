const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

async function startServer() {
    const app = express();
    const students = [
        { id: "1", name: "Alice", age: 20, teacher: { id: "1" } },
        { id: "2", name: "Bob", age: 22, teacher: { id: "2" } },
        { id: "3", name: "Charlie", age: 23, teacher: { id: "1" } },
        { id: "4", name: "David", age: 24, teacher: { id: "2" } },
        { id: "5", name: "Eve", age: 25, teacher: { id: "6" } },
        { id: "6", name: "Frank", age: 26, teacher: { id: "8" } },
        { id: "7", name: "Grace", age: 27, teacher: { id: "10" } },
        { id: "8", name: "Hannah", age: 28, teacher: { id: "3" } },
        { id: "9", name: "Ivy", age: 29, teacher: { id: "4" } },
        { id: "10", name: "Jack", age: 30, teacher: { id: "5" } }
    ]
    const teacher = [
        { id: "1", name: "Mr. Smith", subject: "Math" },
        { id: "2", name: "Ms. Johnson", subject: "English" },
        { id: "3", name: "Mr. Brown", subject: "Science" },
        { id: "4", name: "Ms. Davis", subject: "History" },
        { id: "5", name: "Mr. Wilson", subject: "Art" },
        { id: "6", name: "Ms. Miller", subject: "Music" },
        { id: "7", name: "Mr. Lee", subject: "Physical Education" },
        { id: "8", name: "Ms. Garcia", subject: "Spanish" },
        { id: "9", name: "Mr. Martinez", subject: "French" },
        { id: "10", name: "Ms. Rodriguez", subject: "German" }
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
                subject: String!
            }
        `,
        resolvers: {
            Query: {
                getAllStd: () => students,
                getAllTeacher: () => teacher,
            },
            Student: {
                teacher: (mother) => {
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