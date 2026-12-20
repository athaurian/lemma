---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q299"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 55
question_label: "10.2 Exercise 55"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q299.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the ellipse $b^2x^2 + a^2y^2 = a^2b^2$.

## Hint

Write the ellipse as $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, solve for $y$, and integrate $2y$ from $-a$ to $a$.

## Solution

Divide by $a^2b^2$:

$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \implies y = \pm\frac{b}{a}\sqrt{a^2 - x^2}.$$

The area is

$$A = \int_{-a}^{a} \frac{2b}{a}\sqrt{a^2 - x^2}\,dx = \frac{2b}{a}\cdot\frac{\pi a^2}{2} = \pi ab.$$

The last integral is the area of a semicircle of radius $a$, namely $\frac{\pi a^2}{2}$. So the area of the ellipse is

$$\pi ab.$$
