# Age Calculator API | NODEJS | POSTMAN APPLICATION

A simple REST API built using Node.js and Express that calculates a person’s age in years, months, and days based on their date of birth.

- 
👨‍💻 Author
Virendra D. Verma
<a href="https://www.linkedin.com/in/dharmendraverma95/" target="_blank">🧑‍💻 LinkedIn Profile </a> | <a href="https://www.behance.net/dhirukumar" target="_blank">🧑‍💻 Behance Profile </a>

- 

### Features

- Calculates exact age (years, months, days)
- Accepts date of birth via query parameter
- Validates future dates
- Returns clean JSON responses
- Lightweight and easy to use

### Technologies Used

- Node.js
- Express.js


### Running the Server

- Start the server with:
- node app.js


### The API will be available at:

- http://localhost:3000
- API Endpoints
- Health Check

- GET /
- Confirms the API is running.

- Response:
- Age Calculator API is running
- Calculate Age
- GET /age

### Query Parameters:

- dob (required): Date of birth in YYYY-MM-DD format

- Example Request:
- GET /age?dob=2000-05-15


### Successful Response:
{
  "dateOfBirth": "2000-05-15",
  "age": {
    "years": 24,
    "months": 6,
    "days": 12
  }
}