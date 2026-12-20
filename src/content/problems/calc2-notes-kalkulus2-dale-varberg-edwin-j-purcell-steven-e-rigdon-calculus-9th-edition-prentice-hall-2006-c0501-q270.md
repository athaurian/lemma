---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q270"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 26
question_label: "10.2 Exercise 26"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q270.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 530)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 17-30, find the equation of the given central conic.

Vertical hyperbola with eccentricity $\frac{\sqrt{6}}{2}$ that passes through $(2, 4)$

## Hint

Write $e^2 = \frac{c^2}{a^2} = 1 + \frac{b^2}{a^2}$ to relate $a^2$ and $b^2$, then substitute the point into $\frac{y^2}{a^2} - \frac{x^2}{b^2} = 1$.

## Solution

For a vertical hyperbola $\frac{y^2}{a^2} - \frac{x^2}{b^2} = 1$ with $c^2 = a^2 + b^2$,

$$e^2 = \frac{c^2}{a^2} = 1 + \frac{b^2}{a^2} = \frac{6}{4} = \frac{3}{2} \implies \frac{b^2}{a^2} = \frac{1}{2} \implies b^2 = \frac{a^2}{2}.$$

Substitute $(2,4)$:

$$\frac{16}{a^2} - \frac{4}{b^2} = 1 \implies \frac{16}{a^2} - \frac{8}{a^2} = 1 \implies \frac{8}{a^2} = 1 \implies a^2 = 8.$$

Then $b^2 = 4$, and

$$\frac{y^2}{8} - \frac{x^2}{4} = 1.$$
