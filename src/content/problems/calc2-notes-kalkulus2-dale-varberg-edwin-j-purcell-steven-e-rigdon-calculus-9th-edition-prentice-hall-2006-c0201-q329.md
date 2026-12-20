---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q329"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 11
question_label: "4.2 Exercise 11"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q329.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, evaluate the definite integrals using the definition, as in Examples 3 and 4.

$$\int_0^2 (x + 1)\,dx$$

Hint: Use $\bar{x}_i = \frac{2i}{n}$.

## Hint

Use $\bar x_i = \frac{2i}{n}$ and $\sum i = n(n+1)/2$.

## Solution

$$\sum_{i=1}^n\left(\frac{2i}{n} + 1\right)\frac2n = \frac{4}{n^2}\cdot\frac{n(n+1)}{2} + 2 = 2\cdot\frac{n+1}{n} + 2 \to 4.$$
Hence $\boxed{\int_0^2 (x+1)\,dx = 4}$.
