---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q331"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 13
question_label: "4.2 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q331.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, evaluate the definite integrals using the definition, as in Examples 3 and 4.

$$\int_{-2}^{1} (2x + \pi)\,dx$$

Hint: Use $\bar{x}_i = -2 + \frac{3i}{n}$.

## Hint

Use $\bar x_i = -2 + \frac{3i}{n}$ and $\sum i = n(n+1)/2$.

## Solution

$$\sum_{i=1}^n\left(2\left(-2 + \frac{3i}{n}\right) + \pi\right)\frac3n = (-4 + \pi)3 + \frac{18}{n^2}\cdot\frac{n(n+1)}{2} \to -12 + 3\pi + 9 = 3\pi - 3.$$
Hence $\boxed{\int_{-2}^{1}(2x+\pi)\,dx = 3\pi - 3}$.
