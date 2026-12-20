---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q67"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 39
question_label: "4.4 Exercise 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q67.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_5^8 \sqrt{3x + 1}\,dx$$

## Hint

Set $u = 3x + 1$, $du = 3\,dx$. The limits become $u = 16$ and $u = 25$.

## Solution

Let $u = 3x+1$, $du = 3\,dx$. When $x = 5$, $u = 16$, and when $x = 8$, $u = 25$:
$$\int_5^8 \sqrt{3x+1}\,dx = \frac13\int_{16}^{25} u^{1/2}\,du = \frac13\cdot\frac23\left[u^{3/2}\right]_{16}^{25} = \frac29(125 - 64) = \boxed{\frac{122}{9}}.$$
