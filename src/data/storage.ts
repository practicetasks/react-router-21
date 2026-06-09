export type User = {
    id: number,
    name: string,
    age: number,
    createdAt: Date
}

export const data: User[] = [
    {id: 1, name: 'user1', age: 22, createdAt: new Date()},
    {id: 2, name: 'user2', age: 22, createdAt: new Date()},
    {id: 3, name: 'user3', age: 22, createdAt: new Date()},
    {id: 4, name: 'user4', age: 22, createdAt: new Date()},
    {id: 5, name: 'user5', age: 22, createdAt: new Date()},
    {id: 6, name: 'user6', age: 22, createdAt: new Date()},
]