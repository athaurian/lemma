---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 14
question_label: "4.2 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, evaluate the definite integrals using the definition, as in Examples 3 and 4.

$$\int_{-1}^{1} (3x^2 + 2)\,dx$$

## Hint

Use right endpoints $\bar x_i = -1 + 2i/n$ and $\sum i$, $\sum i^2$.

## Solution

$$\sum_{i=1}^n\left(3\left(-1+\frac{2i}{n}\right)^2 + 2\right)\frac2n = \frac2n\sum_{i=1}^n\left(5 - \frac{12i}{n} + \frac{12i^2}{n^2}\right) \to 10 - 12 + 8 = 6.$$
Hence $\boxed{\int_{-1}^{1}(3x^2+2)\,dx = 6}$.
