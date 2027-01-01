import Tasks from "../models/tasks";
import { RequestHandler } from "express";
import createHttpError from "http-errors";
import mongoose from "mongoose";
import { tasksSchema, TasksInput, UpdateTasksInput, updateTasksSchema } from "../validations/tasks";
import { ZodError } from "zod";

export const getTasks: RequestHandler = async (req, res, next) => {
    try {
        const authenticatedUser = req.session.userId;
        if (!authenticatedUser) {
            throw createHttpError(401, "User not authenticated")
        };

        const title = await Tasks.find({ user: authenticatedUser }).exec();
        
        res.status(200).json(title)

    }
    catch (error) {
        next(error)
    }
};

export const getTasksById: RequestHandler = async (req, res, next) => {
    try {
        const authenticatedUser = req.session.userId;
        if (!authenticatedUser) {
            throw createHttpError(401, "User not authenticated")
        };

        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            throw createHttpError(400, "Invalid title id")
        }

        const task = await Tasks.findById({
            _id: id,
            user: req.session.userId
        });

        if (!task) {
            throw createHttpError(404, "Board not found");
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
};

export const createTasks: RequestHandler<unknown, unknown, TasksInput, unknown> = async (req, res, next) => {
    try {
        const authenticatedUser = req.session.userId;
        if (!authenticatedUser) {
            throw createHttpError(401, "User not authenticated")
        };

        const validateData = tasksSchema.parse(req.body);

        const newTask = await Tasks.create({users: authenticatedUser,...validateData});

        res.status(201).json(newTask);
    }
    catch (error) {
        if (error instanceof ZodError) {
            return next(createHttpError(400, {
                message: "Invalid data",
                errors: error.issues
            }))
        }
        next(error)
    }

};

export const updateTasks: RequestHandler<{ id: string }, unknown, UpdateTasksInput, unknown> = async (req, res, next) => {

    try {
        const authenticatedUser = req.session.userId;
        if (!authenticatedUser) {
            throw createHttpError(401, "User not authenticated")
        };

        const validateData = updateTasksSchema.parse(req.body);

        const tasksId = req.params.id

        if (!mongoose.isValidObjectId(tasksId)) {
            throw createHttpError(400, "Invalid title id")
        }

        const updatedTask = await Tasks.findOneAndUpdate(
            {
                _id: tasksId,
                user: authenticatedUser
            },
            {
                $set: validateData
            },
            {
                new: true,
                runValidators: true
            }
        ).exec();


        if (!updatedTask) {
            throw createHttpError(404, "Board not found")
        }

        res.status(200).json(updatedTask)

    }
    catch (error) {
        if (error instanceof ZodError) {
                    return next(createHttpError(400, {
                        message: "Invalid data",
                        errors: error.issues
                    }));
        
                }
                next(error)
    };
};

export const deleteTasks: RequestHandler = async(req, res, next) => {

    try {
        const authenticatedUser = req.session.userId
        if(!authenticatedUser) {
            throw createHttpError(401, "User not authenticated")
        }

        const tasksId = req.params.id
        if(!mongoose.isValidObjectId(tasksId)) {
            throw createHttpError(400, "Invalid title id")
        }

        const deleteTask = await Tasks.findOneAndDelete({_id:tasksId, user: authenticatedUser})

        res.status(200).json(deleteTask)
    }
    catch(error) {
        next(error)
    }
}
