const corsOptions = {
  origin: [
    "http://localhost:3000",
    "https://yourfrontend.com",
  ],

  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],

  credentials: true,

  allowedHeaders: [
    "Content-Type",
    "Authorization",
  ],
};

export default corsOptions;