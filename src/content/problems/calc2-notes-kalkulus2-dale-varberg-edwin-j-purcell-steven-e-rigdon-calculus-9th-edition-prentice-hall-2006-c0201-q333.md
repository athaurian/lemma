---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 15
question_label: "4.2 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q333.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, evaluate the definite integrals using the definition, as in Examples 3 and 4.

$$\int_0^5 (x + 1)\,dx$$

## Hint

Use right endpoints $\bar x_i = 5i/n$.

## Solution

$$\sum_{i=1}^n\left(\frac{5i}{n} + 1\right)\frac5n = \frac{25}{n^2}\cdot\frac{n(n+1)}{2} + 5 \to \frac{25}{2} + 5 = \frac{35}{2}.$$
Hence $\boxed{\int_0^5 (x+1)\,dx = \frac{35}{2}}$.
