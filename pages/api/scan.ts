export const config = {
  api: {
    bodyParser: false,
  },
};

import formidable from "formidable";
import { IncomingMessage, ServerResponse } from "http";

export default async function handler(req, res) {
  const form = formidable({ multiples: false });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Fehler beim Verarbeiten" }));
      return;
    }

    const result = ["green", "yellow", "red"][Math.floor(Math.random() * 3)];

    console.log("E-Mail an:", fields.email);
    console.log("Bewertung:", result);

    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ status: result }));
  });
}