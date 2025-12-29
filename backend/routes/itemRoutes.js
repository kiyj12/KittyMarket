import {
    getItems,
    addItem,
    deleteItem
} from '../controllers/itemController';

const routes = (app) => {
    app.route('/items').get(getItems).post(addItem)

    app.route('/items/:ItemId').delete(deleteItem)
}

export default routes;