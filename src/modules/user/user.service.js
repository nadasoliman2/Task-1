import {UserModel} from "../../DB/model/index.js"
import { BadRequestException , NotFoundException} from "../../common/exception/domain.exception.js";
export const createcontact = async (data) => {
  const  {email} = data
  const checkuserexist = await UserModel.findOne({email})
  if(checkuserexist){
throw new BadRequestException("user already exist")
  }
  const user = await UserModel.create(data);
  return user;
};
export const getContacts = async () => {
  return await UserModel.find();
};
export const updateContact = async (id, data) => {

  const user = await UserModel.findById(id);

  if (!user) {
    throw new NotFoundException("user not found");
  }

  if (data.username) {
    const [firstName, lastName] = data.username.split(" ");

    data.firstName = firstName;
    data.lastName = lastName;

    delete data.username;
  }

  const updatedUser = await UserModel.findByIdAndUpdate(
    id,
    data,
    { returnDocument: "after" }
  );

  return updatedUser;
};
export const deleteContact = async (id) => {
  const user = await UserModel.findById(id);

  if (!user) {
    throw new NotFoundException("user not found");
  }

  return await UserModel.findByIdAndDelete(id);
};