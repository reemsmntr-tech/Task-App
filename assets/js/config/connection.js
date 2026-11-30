const JsStore = require("jsstore")


let dbName = "eletron_todo_db"

function getDbSchema(){
    let tbTasks = {
        name: "tasks",
        columns: {
            id: {primaryKey: true , autoIncrement: true},
            note: {notNull: true, dataType:"string"}
        }
    }

    let tbTimed = {
        name: "timed",
        columns: {
            id:{primaryKey: true , autoIncrement: true},
            note:{notNull: true, dataType:"string"},
            pick_status: {notNull: true, dataType: "number"},
            pick_time:{notNull: true , dataType: "date_time"}
        }
    }

    let  tbImaged = {
        name: "imaged",
        columns: {
            id: {primaryKey: true , autoIncrement: true},
            note: {notNull: true, dataType:"string"},
            img_uri:{notNull: true, dataType:"string"}
        }

    }

    let db = {
        name: dbName ,
        tables: [tbTasks, tbTimed, tbImaged]
    }

    return db;


}

const connection = new JsStore.Connection(
    new Worker("node_modules/jsstore/dist/jsstore.worker.js")
);

async function initJsStore(){
    let database = getDbSchema();
    let isDbCreated = await connection.initDb(database)

    if(isDbCreated === true){
        console.log("db created")
    }else{
        console.log("db opened")
    }
}

initJsStore()

module.exports = connection;