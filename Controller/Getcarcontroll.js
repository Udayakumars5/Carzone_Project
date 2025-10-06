const multer = require('multer')
const CarModel = require('../Model/Carmodel')


exports.CreateCar = async (req, res) => {
    try {
       
        const { IsPrimary, Brand, Model, DailyRate, TransmissionType, SeatingCapaCity, FuelType, MilegeType, PremiumSymbol,ImageUrl } = req.body;
        const Doc = new CarModel({ IsPrimary, Brand, Model, DailyRate, TransmissionType, SeatingCapaCity, FuelType, MilegeType, PremiumSymbol,ImageUrl})
        await Doc.save()
        return res.json({ Message: "Doc Created", Doc })
    }
    catch (err) {
        return res.json({ Message: err.Message })
    }
}


exports.CarImageUpload = async (req, res) => {
    try {
        let uploadfile = "";
        const filepath = path.join(__dirname, +"/CarImages")

        const UploadStorage = multer.diskStorage({
            destination: filepath,

            filename: (req, file, cb) => {

                const originalname = file.originalname;
                const fileExtension = path.extname(originalname);
                const uniqueSuffix = Date.now();
                const newfilename = path.basename(originalname, fileExtension) + "-" + uniqueSuffix + fileExtension;

                uploadedfilename = "userfile/carimages/" + newfilename;
                cd(null, newfilename)
            }
        })
        const upload = multer({ storage: UploadStorage }).single("CarImage")

        


        upload(req, res, async function (err) {
            if (err) {
                return res.status(500).json({ command: "Error uploading file", err })
            }
            
            res.status(200).json({ ImageUpLoaded: uploadedfilename })
        })
    }
    catch (err) {
        return res.status(500).json({ messaage: err.messaage });
    }

}


exports.GetCarDetails = async (req, res) => {
    try {
        const democar = await CarModel.findOne({ IsPrimary: true })

        if (!democar) {
            return res.status(404).json({ Message: "Luxury Car's Not Found" })
        }

        res.json(democar)
    }
    catch (error) {
        console.error("Error Is Fetching Car Details", error);
        res.status(500).json({ Message: "Server Error Is Retrieving Car Data" })

    }
}


exports.GetAllCarDetails = async (req, res) => {
    try {
        const AllCars = await CarModel.find()
        if (!AllCars || AllCars.length === 0) {
            return res.status(404).json({ Message: "No Cars Found" })
        }
        return res.json({success:true,data:AllCars})
    }
    catch (error) {
        console.error("Error Is Fetching All Car Details", error);
        res.status(500).json({ Message: "Server Error Is Retrieving All Car Data" })
    }
}

