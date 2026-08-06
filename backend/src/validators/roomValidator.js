import { body } from "express-validator";

export const createRoomValidator = [
  body("projectId").notEmpty().withMessage("Project ID is required."),

  body("roomName").trim().notEmpty().withMessage("Room name is required."),

  body("roomType").trim().notEmpty().withMessage("Room type is required."),

  body("direction").trim().notEmpty().withMessage("Direction is required."),

  body("dimensions.length")
    .isFloat({ gt: 0 })
    .withMessage("Length must be greater than 0."),

  body("dimensions.width")
    .isFloat({ gt: 0 })
    .withMessage("Width must be greater than 0."),

  body("dimensions.height")
    .isFloat({ gt: 0 })
    .withMessage("Height must be greater than 0."),
];

export const updateRoomValidator = [
  body("roomName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Room name cannot be empty."),

  body("roomType")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Room type cannot be empty."),

  body("direction")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Direction cannot be empty."),

  body("dimensions.length")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Length must be greater than 0."),

  body("dimensions.width")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Width must be greater than 0."),

  body("dimensions.height")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Height must be greater than 0."),
];
