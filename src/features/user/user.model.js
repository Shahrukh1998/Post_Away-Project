export default class UserModel {
    constructor(id, name, email, password) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }
    static signup(name, email, password) {
        const newUser = new UserModel(users.length + 1, name, email, password);
        users.push(newUser);
        return newUser;
    }
    static signin(email, password) {
        return users.find(u => u.email === email && u.password === password);
    }
}
const users = [];