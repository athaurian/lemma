---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q14"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 50
question_label: "4.3 Exercise 50"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\lim_{x \to 1} \frac{1}{x - 1} \int_1^x \frac{1 + t}{2 + t}\,dt$.

## Hint

It is the difference quotient at $x = 1$ of $H(x) = \int_1^x \frac{1+t}{2+t}\,dt$, so the limit is the integrand at $t = 1$.

## Solution

Let $H(x) = \int_1^x \frac{1+t}{2+t}\,dt$ and $g(t) = \frac{1+t}{2+t}$. By the First Fundamental Theorem $H'(x) = g(x)$, and $H(1) = 0$. Hence
$$\lim_{x \to 1} \frac{1}{x - 1} \int_1^x \frac{1+t}{2+t}\,dt = \lim_{x \to 1} \frac{H(x) - H(1)}{x - 1} = H'(1) = g(1) = \boxed{\frac23}.$$
