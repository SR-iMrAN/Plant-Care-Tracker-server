const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion , ObjectId  } = require('mongodb');
const app = express();
const port=process.env .PORT || 3005;

app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.lq05fyn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
 const plantCollection = client.db('plantDB').collection('plants');
 const userCollection = client.db('plantDB').collection('users');

app.get('/plants',async(req,res)=>{
const cursor = plantCollection.find();
const result =await cursor.toArray();



  // const result = await plantCollection.find().toArray();
  res.send(result);
}
);

app.get('/plants/:id', async (req, res) => {
  const id = req.params.id;
  if (!ObjectId.isValid(id)) {
    return res.status(400).send({ error: 'Invalid plant ID' });
  }
  const objectId = new ObjectId(id);
  const result = await plantCollection.findOne({ _id: objectId });
  if (!result) {
    return res.status(404).send({ error: 'Plant not found' });
  }
  res.send(result);
});










app.post('/plants',async(req,res)=>{
    const newPlant = req.body;  
console.log(newPlant);
  const result = await plantCollection.insertOne(newPlant);
  res.send(result);
})
// Delete a plant by ID
app.delete('/plants/:id', async (req, res) => {
  const id = req.params.id;
  if (!ObjectId.isValid(id)) {
    return res.status(400).send({ error: 'Invalid plant ID' });
  }
  const result = await plantCollection.deleteOne({ _id: new ObjectId(id) });
  if (result.deletedCount === 0) {
    return res.status(404).send({ error: 'Plant not found' });
  }
  res.send({ message: 'Plant deleted successfully' });
});

// Update a plant by ID
app.put('/plants/:id', async (req, res) => {
  const id = req.params.id;
  const updatedPlant = req.body;
  if (!ObjectId.isValid(id)) {
    return res.status(400).send({ error: 'Invalid plant ID' });
  }
  const result = await plantCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: updatedPlant }
  );
  if (result.matchedCount === 0) {
    return res.status(404).send({ error: 'Plant not found' });
  }
  res.send({ message: 'Plant updated successfully' });
});













 // ========= USERS ROUTES =========

   
    app.post('/users', async (req, res) => {
      const newUser = req.body;

      if (!newUser?.email) {
        return res.status(400).send({ error: 'Email is required' });
      }

      //  check if user already exists
      const existingUser = await userCollection.findOne({ email: newUser.email });
      if (existingUser) {
        return res.status(409).send({ message: 'User already exists' });
      }

      const result = await userCollection.insertOne(newUser);
      res.send(result);
    });

    app.get('/users', async (req, res) => {
      const result = await userCollection.find().toArray();
      res.send(result);
    });

    app.get('/users/:email', async (req, res) => {
      const email = req.params.email;
      const user = await userCollection.findOne({ email });
      res.send(user);
    });







    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/',(req,res)=>{
    res.send("my first server")
});

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});