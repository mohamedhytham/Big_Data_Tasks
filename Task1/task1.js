const mongoose = require("mongoose");

// Connect to MongoDB
mongoose
  .connect("MONGODB_CONNECTION")
  .then(() => {
    console.log("MongoDB Connected");
    runOperations();
  })
  .catch((error) => {
    console.log("Database Error:", error);
  });

// Create Schema
const bookSchema = new mongoose.Schema({
  id: Number,
  Book: String,
  author: String,
});

// Create
const Book = mongoose.model("Book", bookSchema);


async function runOperations() {
  try {
    // POST
    const books = await Book.create([
      { id: 1, Book: "Palace Walk", author: "Naguib Mahfouz" },
      { id: 2, Book: "The Days", author: "Taha Hussein" },
    ]);
    console.log("POST:", books);

    // GET
    const allBooks = await Book.find();
    console.log("GET:", allBooks);

    // PATCH
    const updatedBook = await Book.findOneAndUpdate(
      { id: 1 },
      { author: "Naguib Mahfouz (Updated)" },
      { new: true, runValidators: true }
    );
    if (!updatedBook) {
      return console.log("Book not found");
    }
    console.log("PATCH:", updatedBook);

    // DELETE
    const deletedBook = await Book.findOneAndDelete({ id: 2 });
    if (!deletedBook) {
      return console.log("Book not found");
    }
    console.log("DELETE:", deletedBook);
  } catch (error) {
    console.log("Database Error:", error);
  } finally {
    await mongoose.connection.close();
  }
}