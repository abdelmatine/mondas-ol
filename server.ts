import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Testimonials storage (in-memory for demo, but could be a file)
  let testimonials = [
    { id: '1', userId: 'system1', userName: 'Chef Marco Rossi', userRole: 'Michelin Star Chef', text: '"The best olive oil I have ever tasted. The texture and aroma are incomparable."', rating: 5, date: '2026-01-15' },
    { id: '2', userId: 'system2', userName: 'Elena Kostas', userRole: 'Food Critic', text: '"Authentic taste that takes my dishes to a new level. A must in every kitchen."', rating: 5, date: '2026-02-10' },
    { id: '3', userId: 'system3', userName: 'Dr. Andreas Bauer', userRole: 'Nutritionist', text: '"The quality and freshness are palpable. An excellent product for a healthy diet."', rating: 5, date: '2026-03-05' }
  ];

  // API Routes
  app.get("/api/testimonials", (req, res) => {
    res.json(testimonials);
  });

  app.post("/api/testimonials", (req, res) => {
    const { userId, userName, userRole, text, rating } = req.body;
    
    // Check if user already has a testimonial
    const existingIndex = testimonials.findIndex(t => t.userId === userId);
    const newTestimonial = {
      id: existingIndex >= 0 ? testimonials[existingIndex].id : Date.now().toString(),
      userId,
      userName,
      userRole,
      text,
      rating,
      date: new Date().toISOString().split('T')[0]
    };

    if (existingIndex >= 0) {
      testimonials[existingIndex] = newTestimonial;
    } else {
      testimonials.push(newTestimonial);
    }

    res.json(newTestimonial);
  });

  app.delete("/api/testimonials/:id", (req, res) => {
    const { id } = req.params;
    testimonials = testimonials.filter(t => t.id !== id);
    res.status(204).send();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
