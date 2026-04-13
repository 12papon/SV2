import cors from "cors";

const allowOrigin = ["http://localhost:27017", "http://yourdomain.com"];
const corsOptions = {
  //request checking
  origin: (origin, callback) => {
    if (!origin || allowOrigin.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`cors policy has no alowed this domain`));
    }
  },
  //methods
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  //allowed headers
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  //credentials cookie or authentication
  credentials: true,
  //options success status for tv or old browser
  optionsSuccessStatus: true,
};

export default cors(corsOptions);
