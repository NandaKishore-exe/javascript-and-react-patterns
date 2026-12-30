let instance;

class DBConnection {
  constructor(uri) {
    if(instance){
        throw new Error("You can only create one DBConnection instance!");
    }
    this.uri = uri;
    instance = this
  }

  connect() {
    console.log(`DB ${this.uri} has been connected!`);
  }

  disconnect() {
    console.log('DB disconnected');
  }
}

const connection = Object.freeze(new DBConnection('mongodb://...'));
// const connection2 = Object.freeze(new DBConnection('sql server connected'))

connection.connect();
// connection2.connect(); // will throw error