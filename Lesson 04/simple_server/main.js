// The fiorst line of code assigns the port number you'll use
//  for the application

const port = 3000;

// Then you require to import a specific Node.js module 
// called http and save it as a constant

const http = require("http");


// You also require the http-status-codes package to provide 
// constants representing HTTP status code

const httpStatus = require("http-status-codes");


// Next, you use the HTTP variable as a reference to the http module to
// create a server, using the module's createServer function, and store
// the resulting server in a variable called app.

const app = http.createServer((request, response) => {

// You log that a request was received from the client
  console.log("Received an incoming request!");

// The first line uses a writeHead method to define some basic properties
// of the response's HTTP header
// HTTP header contains fields of informagtion that describes the content being
// transferred in a request or response.
// In this case you're returning httpStatus.OK, which represents a 200
// response code, and an HTML contenmt type to indicate that the server
// received a rewuest successfully and will return content in form of HTML
  response.writeHead(httpStatus.OK, {
    "Content-Type": "text/html",
  });

  let responseMessage = "<h1>Test webpage with Node.js!</h1>";
  response.write(responseMessage);
  response.end();
  console.log(`Sent a response : ${responseMessage}`);
});


// The last line of code takes the server instance, app, and runs the 
// listen method to indicate that the server is ready for incoming 
// requests at port 3000.

app.listen(port);
console.log(`The server has started and is listening on port number: ${port}`);
