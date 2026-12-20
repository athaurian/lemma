---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 49
question_label: "4.3 Exercise 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\lim_{x \to 0} \frac{1}{x} \int_0^x \frac{1 + t}{2 + t}\,dt$.

## Hint

The quotient is a difference quotient of $H(x) = \int_0^x \frac{1+t}{2+t}\,dt$ at $x = 0$, so its limit is $H'(0)$.

## Solution

Let $H(x) = \int_0^x \frac{1+t}{2+t}\,dt$ and $g(t) = \frac{1+t}{2+t}$. By the First Fundamental Theorem $H'(x) = g(x)$, and $H(0) = 0$. Then
$$\lim_{x \to 0} \frac{1}{x} \int_0^x \frac{1+t}{2+t}\,dt = \lim_{x \to 0} \frac{H(x) - H(0)}{x - 0} = H'(0) = g(0) = \boxed{\frac12}.$$
(The same value comes from l'Hôpital's Rule applied to the $0/0$ form.)
