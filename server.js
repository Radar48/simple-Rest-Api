const express = require("express");
const app = express();

app.use(express.json());

let applications = [
    { id: 1, company: "Google", position: "Software Intern", status: "Applied" },
    { id: 2, company: "Amazon", position: "Backend Intern", status: "Interview" }
];

app.get("/applications", (req, res) => {
    res.json(applications);
});

app.get("/applications/:id", (req,res) => {
    const id = parseInt(req.params.id);
    const application = applications.find(app => app.id === id);

    if (!application) {
        return res.status(404).json({ message: "Application not Found"});

    }

    res.json(application);
});

app.post("/applications", (req, res) => {

    if (!req.body || !req.body.company) {
        return res.status(400).json({ message: "Company name required" });
    }
    const newApp = {
        id: applications.length + 1,
        company: req.body.company,
        position: req.body.position,
        status: req.body.status
    };

    applications.push(newApp);

    res.status(201).json(newApp);
});

app.put("/applications/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const appIndex = applications.findIndex(a => a.id === id);

    if (appIndex === -1) {
        return res.status(404).json({message: "Application not found"});
    }

    applications[appIndex] = {
        ...applications[appIndex],
        ...req.body
    };

    res.json(applications[appIndex]);
});

app.delete("/applications/:id", (req, res) => {

    const id = parseInt(req.params.id);

    applications = applications.filter(app => app.id !== id);

    res.json({message: "Application deleted"});
});


const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});