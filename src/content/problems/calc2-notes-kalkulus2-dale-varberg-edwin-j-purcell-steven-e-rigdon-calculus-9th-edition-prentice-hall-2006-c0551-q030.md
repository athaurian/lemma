---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps105"
question_number: 38
question_label: "10.5 Exercise 38"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q030.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 551)"
rubric_files: []
has_diagram: false
---

## Problem

38. Prove that $r = a\sin\theta + b\cos\theta$ represents a circle and find its center and radius.

## Hint

Multiply both sides by $r$ and convert each term to Cartesian.

## Solution

Multiplying by $r$ gives $r^2 = ar\sin\theta + br\cos\theta$, that is,

$$x^2 + y^2 = ay + bx.$$

Completing the squares,

$$\left(x - \frac{b}{2}\right)^2 + \left(y - \frac{a}{2}\right)^2 = \frac{a^2 + b^2}{4}.$$

So the graph is the circle with center $\left(\frac{b}{2}, \frac{a}{2}\right)$ and radius $\frac{1}{2}\sqrt{a^2 + b^2}$.