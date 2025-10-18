import express from 'express';
import multer from 'multer';

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = new Map();

app.get('/health', (_, res) => res.json({ ok: true }));

app.put('/api/self/hrm_leave_application/:id', upload.single('fattached_file'), (req, res) => {
  const { id } = req.params;
  const prev = db.get(id) || { id };
  const data = {
    ...prev,
    ...req.body,
    id,
    fattached_file: req.file
      ? {
          originalname: req.file.originalname,
          mimetype: req.file.mimetype,
          filename: req.file.filename,
          size: req.file.size,
        }
      : prev.fattached_file,
  };
  db.set(id, data);
  res.json({ message: 'Updated', data });
});

const PORT = 8069;
app.listen(PORT, () => console.log(`API running at http://127.0.0.1:${PORT}`));
