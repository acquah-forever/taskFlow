import { InferSchemaType, model, Schema } from "mongoose";

const taskSchema = new Schema({
    task: {type: String, required: true}
},
{
    timestamps : true
});

type Tasks = InferSchemaType<typeof taskSchema>;
export default model <Tasks>("Tasks", taskSchema)