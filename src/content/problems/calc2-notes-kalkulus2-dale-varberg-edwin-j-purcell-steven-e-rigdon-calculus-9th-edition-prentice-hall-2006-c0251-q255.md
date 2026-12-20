---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q255"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 12
question_label: "Sample Test 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q255.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int_1^5 \frac{y^2 + y + 1}{\sqrt[5]{2y^3 + 3y^2 + 6y}}\,dy$$

## Hint

The numerator is one sixth of the derivative of the radicand, so substitute $u = 2y^3 + 3y^2 + 6y$.

## Solution

Let $u = 2y^3 + 3y^2 + 6y$, so $du = 6(y^2 + y + 1)\,dy$. The limits become $u = 11$ and $u = 355$.
$$\frac16\int_{11}^{355} u^{-1/5}\,du = \frac16\cdot\frac54\left[u^{4/5}\right]_{11}^{355} = \boxed{\frac{5}{24}\left(355^{4/5} - 11^{4/5}\right)} \approx 21.434.$$
