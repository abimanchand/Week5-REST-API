# CN5006 Week 5 | Express and MongoDB

Start MongoDB locally on 27017. Install Node 22 or 24 or newer. In this folder run

    npm ci
    npm start

Visit http://127.0.0.1:5000/lab and leave the terminal running. If port 5000 is occupied use PORT=5050 npm start and visit http://127.0.0.1:5050/lab. Week5index.js also runs index.js. Use the original ZIP spelling of Week4lab.js and Personform.html.

## Repeat the evidence run

Use an empty AbhimanWeek5DB.personCollection. Use only lab records. Repeated inserts create duplicates. The clear display button only clears responses. A second terminal can run node check.js for a direct database check, or node records.js for http://127.0.0.1:5051 (refresh after changes). Stop servers with Control C.

1. Try all GET buttons for the basic and student routes. The singular /user path and student 4 should return 404. Submit the student form with sample details. It echoes them without writing to MongoDB.
2. Open the Person form twice. Save Asha, 30, Female, 3500 and Alex, 45, Male, 4100. Each POST /insertOne creates one document. Return to the API client.
3. Click POST /insertMany once for the four starter records. GET /persons and GET /countDocuments should give six. GET /findFemalesOver30 should return NeeshaNN and Asha.
4. PUT /updateManyPersons sets every female salary to 5555. Check GET /persons and refresh the database view. Expect three changes.
5. DELETE /deleteManyPersons permanently removes every employee aged 45 or older from this lab collection. Confirm only with disposable records. Expect Alex and NeeshaNN to be removed. GET /countDocuments should return four.
6. The assignment requires a GitHub link. When authorised, upload the source files to the student's repository, excluding node_modules, .env and the original starter archive. Add the repository link to the report. No remote account or database password is needed to run this app.
