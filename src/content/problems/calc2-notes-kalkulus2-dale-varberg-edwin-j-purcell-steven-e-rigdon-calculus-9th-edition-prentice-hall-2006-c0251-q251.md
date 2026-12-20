---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q251"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 8
question_label: "Sample Test 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q251.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int_0^2 \frac{t^3}{\sqrt{t^4 + 9}}\,dt$$

## Hint

Substitute $u = t^4 + 9$.

## Solution

Let $u = t^4 + 9$, so $du = 4t^3\,dt$. The limits become $u = 9$ and $u = 25$.
$$\frac14\int_9^{25} u^{-1/2}\,du = \frac12\left[\sqrt{u}\right]_9^{25} = \frac12(5 - 3) = \boxed{1}.$$
