---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q74"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 46
question_label: "4.4 Exercise 46"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q74.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_1^4 \frac{(\sqrt{x} - 1)^3}{\sqrt{x}}\,dx$$

## Hint

Set $u = \sqrt{x} - 1$, $du = \frac{dx}{2\sqrt{x}}$. The limits become $u = 0$ and $u = 1$.

## Solution

Let $u = \sqrt x - 1$, $du = \frac{dx}{2\sqrt x}$. When $x = 1$, $u = 0$, and when $x = 4$, $u = 1$:
$$\int_1^4 \frac{(\sqrt x - 1)^3}{\sqrt x}\,dx = 2\int_0^1 u^3\,du = 2\cdot\frac14 = \boxed{\frac12}.$$
