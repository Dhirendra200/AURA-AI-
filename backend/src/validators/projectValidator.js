import { body } from "express-validator";

export const createProjectValidator = [

  body("projectName")
    .trim()
    .notEmpty()
    .withMessage("Project name is required."),

  body("budget")
    .isNumeric()
    .withMessage("Budget must be a valid number."),

  body("interiorStyle")
    .trim()
    .notEmpty()
    .withMessage("Interior style is required."),

];

export const updateProjectValidator = [

  body("projectName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Project name cannot be empty."),

  body("budget")
    .optional()
    .isNumeric()
    .withMessage("Budget must be a valid number."),

  body("interiorStyle")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Interior style cannot be empty."),

];