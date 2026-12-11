import database from '../db/database.js'
const users = database.users

//get all users
export const getAllusers = (req, res) =>{
    return res.json(users)
}

//get userId
const getUserId = (req, res) => {
    const {id} = req.params
    const user = users.find((u) => u.id ===Number(id))
    if(!useId) {
       return res.status(404).json({ error: 'UserId must exist!'})
    }
    return res.json(users)
}
//adding a user
export const addNewUser = (req, res) => {
    const {name, email} = req.body;

    if(!name || !email){
        return res.status(404).json({error:'all fields are required'})
    }
    const newUser = {
        id:users.length + 1,
        name,
        email
    }

    users.push(newUser)

    return res.status(201).json(users)
}
//updateUserById
export const updateUserById =  (req, res) => {
    const {id}= req.params
    const user = users.find((u) => u.id ===Number(id))

    const {name, email} = req.body;

    user.name = name
    user.email = email
    
    return res.json(users)

}

//deleting a user
export const deleteUser = (req, res) => {
    const {id} = req.params
    const userIndex = users.findIndex((u) => u.id ===Number(id))
    if(!userIndex){
        return res.staTUS(404).json({error: 'User does not exist!'})
    }
    const deleteUser = users.splice(userIndex, 1)

    return res.json({
        message: 'User deleted successfully!',
        user: deleteUser[0]
    })
}