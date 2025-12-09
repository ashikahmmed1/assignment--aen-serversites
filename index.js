const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://models-DB:iJVLyQDCIBauaSDB@cluster0.sl2kqjc.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // await client.connect();

    const db = client.db('management-db');
    const modelCollection = db.collection('management');

    // ✔ GET with email filter
    app.get("/management", async (req, res) => { 
      const email = req.query.email;
      let query = {};

      if (email) {
        query.email = email;
      }

      const result = await modelCollection.find(query).toArray();
      res.send(result);
    });

    // ✔ POST insert
    app.post("/management", async (req, res) => {
      const data = req.body;
      const result = await modelCollection.insertOne(data);

      res.send({
        success: true,
        result
      });
    });



    // ✔ DELETE by ID
    app.delete("/management/:id", async (req, res) => {
      const id = req.params.id;

      const result = await modelCollection.deleteOne({
        _id: new ObjectId(id)
      });

      res.send(result);
    });



   app.get("/overview", async (req, res) => {
    const income = await collection.countDocuments({ type: "Income" });
    const expense = await collection.countDocuments({ type: "Expense" });

    const totalIncome = await collection.aggregate([
        { $match: { type: "Income" } },
        { $group: { _id: null, sum: { $sum: "$amount" } } }
    ]).toArray();

    const totalExpense = await collection.aggregate([
        { $match: { type: "Expense" } },
        { $group: { _id: null, sum: { $sum: "$amount" } } }
    ]).toArray();

    res.send({
        totalIncome: totalIncome[0]?.sum || 0,
        totalExpense: totalExpense[0]?.sum || 0,
        totalBalance: (totalIncome[0]?.sum || 0) - (totalExpense[0]?.sum || 0)
    });
});
      



app.put("/management/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const result = await modelCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: data }
  );

  res.send(result);
});


 app.get("/management/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      return res.status(400).send({ message: "Invalid ID" });
    }

    const result = await modelCollection.findOne({
      _id: new ObjectId(id)
    });

    if (!result) {
      return res.status(404).send({ message: "Not Found" });
    }

    res.send(result);

  } catch (err) {
    console.log(err);
    res.status(500).send({ message: "Server error", error: err.message });
  }
});

router.get("/management", async (req, res) => {
    const email = req.query.email;
    const data = await collection.find({ email }).toArray();
    res.send(data);
});


  app.delete("/management/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await modelCollection.deleteOne({
      _id: new ObjectId(id)
    });

    // result = { acknowledged: true, deletedCount: 1 }

    res.send(result);

  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});





    console.log("MongoDB Connected!");
  } finally {}
}

run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Server is running fine!");
});

app.listen(port, () => { 
  console.log(`Server is listening on port ${port}`);
});
