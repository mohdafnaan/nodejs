// the begning -- 2009 =, ryan dhals vision
/*
in 2009, a software engineer named ryan dhal from the U.S created Node.JS

At that time :
. javaScript was only used in browsers.
. servers were built using PHP, python, or java.
. Each request on the server would create a new thread, consuming memory and slowing things down under heavy load.

ryan found this ineficienet, especially after seeing how web browsers handeled asynchronous events(non-blocking operation)

he wanted the same non-blocking behavior on the server.
that`s how node.js was born -- to bring javascript to the backend, but in a faster and more scalable way.


THE CORE IDEA -- Event-driven & Non-blocking 1/0
ryan build node.js using:
. Googles V8 Engine (the same engine that powers crome)
. libuv (a c library for asynchronous I/o)

This combination allowed node.js :
. handle many requests at once using a single thread
. Avoid blocking while waiting for tasks like file reading or database queries  

IN SHORT
Node.js introduced a single-threaded, event-driven architecture that made lightweight abd fast.



Early Days (2009-2011)
.2009: Node.js was relaesed at the JSConf EU conference.
.2010: npm (Node package manager) was introduced -- the game changer.
developers could easily install and share reusable packages.
.2011: Companies likedIn  and uber started using Node.js for their backends due to its speed and scalability.

EXAMPLE :
LinkedIn moved from Ruby on Rails to Node.js and saw their servers handle 10x more traffic with fewer machines.

RISE IN POPULARITY(2012-2015)
Node.js rapidly became the go-to choice for building:
.APIs
.real-time applications (chat, live updates)
.command-line tools
.developer utilities

Big companies joined:
.netflix(for streaming)
.PayPal(for faster APIs)
.eBay, Walmart, and NASA adopted Node.js in production.

however, around 2014, there was community tension -- development was slow and contributors were frustrated.

TODAYS ECOSYSTEM
the Node.js ecosystem is massive:
.over 2 million+ packages on npm
.used yb 90% of modern web developers
.foundation for frameworks like Express.js,fastify, and AdonuisJS

its no longer "just javascript on the server"--
its the backbone of the modern web developers, conecting APIs, microservers, and tools.

YEAR                                  EVENT
2009                                  ryan dhal creates Nod.js
2010                                  npm(node package manager) is launched
2011                                  linkedIn & uber adopt Node.js
2014                                  io.js fork due to governance issues
2015                                  io.js merges back -> Node.js Foundation formed
2017+                                 async/await, ES modules, and major improvements
2020s                                 Node.js becomes a global standard for web servers
