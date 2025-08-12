import User from "../../DB/models/user.model.js";



// create User

export const createUser = async (req, res) => {
    try {

        const user = new User(req.body);
        await user.save();

        // const user = await User.create(...req.body);



        res.status(201).json({ 
            message: "User created successfully", 
            user: user 
        });
        
    } catch (error) {
        return res.status(500).json({ message: "Error in Created User", stack: error.stack });
    }

}


// find user

export const findUser = async (req, res) => {
    try {

        const {id} = req.params;

        // const user = await User.find({_id : id })
        // const user = await User.findById(id).select("name age email")

        const user = await User.findById(id , {name:1 , age : 1 , _id:0 , email:1});
        return user ? res.status(200).json({ message: "User found successfully", user: user })
            : res.status(404).json({ message: "User not found" });
    } catch (error) {
        return res.status(500).json({ message: "Error in Finding User", stack: error.stack } );
    }
}


// find all user


export const findAllUsers = async (req, res) => {
    try {

        const users = await User.find({}).select("name age email -_id");
        return users ? res.status(200).json({ message: "Users found successfully", users: users })
            : res.status(404).json({ message: "No users found" });

    } catch (error) {
        return res.status(500).json({ message: "Error in Finding All Users", stack: error.stack });
    }
}


// update user

export const updateUser = async (req, res) => {
    try {
        
        const {id} = req.params;
        const user = await User.findByIdAndUpdate({ _id: id }, { ...req.body }, { new: true, runValidators: true });

        // const user = await User.updateOne({ _id: id }, { ...req.body }, { new: true, runValidators: true });
        // const user = await User.findOneAndUpdate({_id : id} , {...req.body}, {new : true, runValidators: true});
        
        return user ? res.status(200).json({ message: "User updated successfully", user: user })
            : res.status(404).json({ message: "User not found" });



    } catch (error) {
       
        
        return res.status(500).json({ message: "Error in Updating User", stack: error.stack });
    }


}



// deleteUser

export const deleteUser = async (req, res) => {
    try {

        const { id } = req.params;

        const user = await User.findByIdAndDelete({_id : id});
        return user ? res.status(200).json({ message: "User deleted successfully", user: user })
            : res.status(404).json({ message: "User not found" });
    } catch (error) {
        return res.status(500).json({ message: "Error in Deleting User", stack: error.stack });
    }
}