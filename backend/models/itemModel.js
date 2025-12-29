import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ItemSchema = new Schema({
    sku: {
        type: Number,
        required: 'sku is required',
        unique: true
    },
    name: {
        type: String,
        required: 'name is required',
    },
    purrice: {
        type: Number,
        required: 'Purrice is required',
    },
    description: {
        type: String,
        required: 'Description is required',
    },
    imageUrl: {
        type: String,
        required: 'Image URL is required',
    },
    alt: {
        type: String,
        required: 'Image alternative text is required'
    }
});

// Create colletcion
export default mongoose.model('Item', ItemSchema)
// items
