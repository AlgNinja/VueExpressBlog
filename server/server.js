const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello from the Express server!')
})

app.get('/api/data', (req, res) => {
    res.json({message: 'Data from Express backend' })
})

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`)
})
