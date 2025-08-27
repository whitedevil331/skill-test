const express = require("express");
const router = express.Router();
const studentController = require("./students-controller");
const { validateRequest } = require("../../utils/validate-request");
const { StudentFilterSchema, AddStudentSchema, UpdateStudentSchema, GetStudentDetailSchema, ReviewStudentStatusSchema } = require("./students-schema");

router.get("", validateRequest(StudentFilterSchema), studentController.handleGetAllStudents);
router.post("", validateRequest(AddStudentSchema), studentController.handleAddStudent);
router.get("/:id", validateRequest(GetStudentDetailSchema), studentController.handleGetStudentDetail);
router.post("/:id/status", validateRequest(ReviewStudentStatusSchema), studentController.handleStudentStatus);
router.put("/:id", validateRequest(UpdateStudentSchema), studentController.handleUpdateStudent);

module.exports = { studentsRoutes: router };
