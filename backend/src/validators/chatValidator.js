import { body } from "express-validator";

export const chatValidator = [

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required.")

    .isLength({ max: 2000 })
    .withMessage("Message cannot exceed 2000 characters."),

];