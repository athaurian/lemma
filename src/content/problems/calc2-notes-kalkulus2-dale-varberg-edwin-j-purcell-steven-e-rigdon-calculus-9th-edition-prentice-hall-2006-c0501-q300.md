---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q300"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 56
question_label: "10.2 Exercise 56"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q300.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Find the volume of the solid obtained by revolving the ellipse $b^2x^2 + a^2y^2 = a^2b^2$ about the $y$-axis.

## Hint

Use horizontal slices: $V = \int_{-b}^{b} \pi x^2\,dy$ with $x^2 = a^2\left(1 - \frac{y^2}{b^2}\right)$.

## Solution

Solving for $x^2$:

$$x^2 = a^2\left(1 - \frac{y^2}{b^2}\right).$$

Revolving about the $y$-axis, the volume is

$$V = \int_{-b}^{b} \pi x^2\,dy = \pi a^2\int_{-b}^{b}\left(1 - \frac{y^2}{b^2}\right)dy = \pi a^2\left[y - \frac{y^3}{3b^2}\right]_{-b}^{b} = \pi a^2\left(2b - \frac{2b}{3}\right) = \frac{4}{3}\pi a^2 b.$$
