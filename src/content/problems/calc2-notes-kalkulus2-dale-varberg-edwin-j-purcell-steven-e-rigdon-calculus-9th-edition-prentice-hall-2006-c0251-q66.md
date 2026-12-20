---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q66"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 38
question_label: "4.4 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q66.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_2^{10} \sqrt{y - 1}\,dy$$

## Hint

Set $u = y - 1$, $du = dy$. The limits become $u = 1$ and $u = 9$.

## Solution

Let $u = y-1$, $du = dy$. When $y = 2$, $u = 1$, and when $y = 10$, $u = 9$:
$$\int_2^{10} \sqrt{y-1}\,dy = \int_1^9 u^{1/2}\,du = \left[\frac23 u^{3/2}\right]_1^9 = \frac23(27 - 1) = \boxed{\frac{52}{3}}.$$
