import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import {bodySchema,updateBodySchema,deleteSchema} from './user.validation.js'
import {createcontact,getContacts,updateContact,deleteContact} from './user.service.js'
const router = Router();


router.post("/", validation(bodySchema), async(req, res) => {
    console.log(req.body)
const users = await createcontact(req.body)
    return res.status(200).json({users})
})
router.get("/", async(req, res) => {
    const users = await getContacts();
    return res.status(200).json({message:"user list",users})
})
router.patch("/:id",validation(updateBodySchema), async (req, res) => {
  const user = await updateContact(
    req.params.id,
    req.body
  );

  return res.status(200).json({
    message: "updated",
    user,
  });
});
router.delete("/:id",validation(deleteSchema), async (req, res) => {
  await deleteContact(req.params.id);

  return res.status(200).json({
    message: "deleted",
  });
});
export default router;