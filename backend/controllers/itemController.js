import Item from '../models/itemModel';

export const getItems = async (req, res) => {
    try {
        const items = await Item.find({});
        res.json(items);
    } catch (error) {
        res.status(500).json({message: 'Server Error'});
    }
};

export const addItem = async (req, res) => {
    let newItem = new Item(req.body);

    try {
        const item = await newItem.save();
        res.json(item);
    } catch (err) {
        res.send(err);
    }
};

export const deleteItem = async (req, res) => {
    try {
        await Item.deleteOne({_id: req.params.ItemId});
        res.json({message: 'Item deleted'});
    } catch (err) {
        res.send(err);
    }
};