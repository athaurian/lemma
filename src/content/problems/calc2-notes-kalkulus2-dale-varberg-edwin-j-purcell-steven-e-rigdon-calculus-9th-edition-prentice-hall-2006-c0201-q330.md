---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q330"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 12
question_label: "4.2 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q330.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, evaluate the definite integrals using the definition, as in Examples 3 and 4.

$$\int_0^2 (x^2 + 1)\,dx$$

## Hint

Use right endpoints $\bar x_i = 2i/n$ and $\sum i^2 = n(n+1)(2n+1)/6$.

## Solution

$$\sum_{i=1}^n\left(\frac{4i^2}{n^2} + 1\right)\frac2n = \frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} + 2 \to \frac{8}{3} + 2 = \frac{14}{3}.$$
Hence $\boxed{\int_0^2 (x^2+1)\,dx = \frac{14}{3}}$.
