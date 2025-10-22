
export type User = {
    id: number,
    userName: string
}

let users:User[] = [{id: 1, userName: "Bond"}];

//export const getAllUsers = () => [...users];

export const addUser = (user:User):boolean => {
    if(users.findIndex(elem => elem.id === user.id)!== -1)
        return false;
    users.push(user);
    return true;
}
const getUserIndex = (userId: number) => {
    const index = users.findIndex(elem => elem.id === userId)
    return index;
}
export const getUser = (userId: number):User|null => {
    const index = getUserIndex(userId);
    return index === -1? null : users[index];
}

export const removeUser = (userId:number):User|null => {
    const index = getUserIndex(userId)
    if(index === -1)
        return null;
    const removedUser = users.splice(index, 1)
    return removedUser[0];
}

export const updateUser = (newUserData:User):boolean => {
    const index = getUserIndex(newUserData.id)
    if(index === -1)
        return false;
    users[index] = newUserData;
    return true;
}
