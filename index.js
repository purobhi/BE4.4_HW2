
const express = require("express")
const app = express()

const {initializeDatabase} = require("./db/db.connect")

const Hotel = require("./models/hotel.models")

app.use(express.json())

initializeDatabase()

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));


async function createHotel(newHotel){
    try{
        const hotel = new Hotel(newHotel)
        const saveHotel = await hotel.save()
        return saveHotel
    } catch(error){
        throw error 
    }
    
}

app.post("/hotels",async(req,res)=>{
    try{
        const savedHotel = await createHotel(req.body)
        res.status(201).json({message: "Hotel added successfully." , hotel: savedHotel})
    } catch(error){
        res.status(500).json({error: "Failed to add hotel"})
    }
})



//Q1  to read all hotels from the Database

async function readAllHotels(){
    try{
  const allHotels = await Hotel.find()

  return allHotels
    } catch(error){

        console.log(error)

    }
}

app.get("/hotels",async(req,res) => {
    try{
        const hotels = await readAllHotels()
        if(hotels.length != 0){
            res.json(hotels)
        } else {
            res.status(404).json({ error: "No hotels found."})
        }
    }catch(error){
res.status(500).json({error: "Failed to fetch hotels"})
    }
})

//Q2 to read a hotel by its name from the Database
async function readHotelByName(hotelName){

    try{

        const hotel = await Hotel.findOne({name:hotelName})
        return hotel

    } catch(error){
        
        throw error

    }

}

app.get("/hotels/:hotelName", async (req,res) => {
    try{

        const hotel = await readHotelByName(req.params.hotelName)
        if(hotel){
            res.json(hotel)
        } else {
            res.status(404).json({error: "Hotel not found"})
        }

    } catch(error){
        res.status(500).json({error: "Failed to fetch hotel."})
    }
} )


//Q3 to read a hotel by phone number from the Database

async function readHotelByPhoneNumber(hotelPhoneNumber){

    try{

        const hotel = await Hotel.findOne({phoneNumber:hotelPhoneNumber})
        return hotel

    } catch(error){

        

        throw error

    }

}

app.get("/hotels/directory/:phoneNumber", async (req,res) => {
    try{

        const hotel = await readHotelByPhoneNumber(req.params.phoneNumber)
        if(hotel){
            res.json(hotel)
        } else {
            res.status(404).json({error: "Hotel not found"})
        }

    } catch(error){
        res.status(500).json({error: "Failed to fetch hotel."})
    }
} )


//Q4 to read all hotels by rating from the Database

async function readHotelByRating(hotelRating){

    try{

        const hotels = await Hotel.find({rating:hotelRating})
        return hotels

    } catch(error){

        

        throw error

    }

}


app.get("/hotels/rating/:hotelRating", async (req,res) => {
    try{

        const hotels = await readHotelByRating(req.params.hotelRating)
        if(hotels){
            res.json(hotels)
        } else {
            res.status(404).json({error: "Hotel not found"})
        }

    } catch(error){
        res.status(500).json({error: "Failed to fetch hotel."})
    }
} )


//Q5 to read all hotels by category from the Database
async function readHotelsByCategory(hotelCategory){

    try{

        const hotels = await Hotel.find({category:hotelCategory})
        return hotels

    } catch(error){

        

        throw error

    }

}

app.get("/hotels/category/:hotelCategory", async (req,res) => {
    try{

        const hotels = await readHotelsByCategory(req.params.hotelCategory)
        if(hotels){
            res.json(hotels)
        } else {
            res.status(404).json({error: "Hotel not found"})
        }

    } catch(error){
        res.status(500).json({error: "Failed to fetch hotel."})
    }
} )

//to delete a hotel data by their ID in the Database

async function deleteHotel(hotelId){
    try{

        const deletedHotel = await Hotel.findByIdAndDelete(hotelId)
        return deletedHotel

    } catch (error){
        console.log(error)
    }
}

app.delete("/hotels/:hotelId" , async(req,res) => {
    try{ 

        const deletedHotel = await deleteHotel(req.params.hotelId)
        if(deletedHotel){
            res.status(200).json({message: "Hotel deleted successfully."})
        }       

    } catch(error){
        res.status(500).json({error: "Failed to delete hotel."})
    }
} )


// to update a hotel data by their ID in the Database

async function updateHotel(hotelId, dataToUpdate) {
    try{
        const updatedHotel = await Hotel.findByIdAndUpdate(hotelId,dataToUpdate,{new:true,})
        return updatedHotel
    } catch(error){
        console.log("Error in updating Hotel rating" , error)
    }
}

app.post("/hotels/:hotelId" , async(req,res)=>{
    try{
        const updatedHotel = await updateHotel(req.params.hotelId, req.body)
        if(updatedHotel){
            res.status(200).json({message: "Hotel updated successully.", updatedHotel:updatedHotel})
        } else {
            res.status(404).json({error: "Hotel not found"})
        }
    } catch(error){
        res.status(500).json({error: "failed to update hotel."})
    }
})

const PORT = 3000
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})






