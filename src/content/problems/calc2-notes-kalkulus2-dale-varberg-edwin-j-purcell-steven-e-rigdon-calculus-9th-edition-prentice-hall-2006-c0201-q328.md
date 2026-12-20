---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q328"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 10
question_label: "4.2 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q328.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-10, use the given values of $a$ and $b$ and express the given limit as a definite integral.

$$\lim_{|P|\to 0}\sum_{i=1}^{n}(\sin\bar{x}_i)^2\,\Delta x_i; \quad a = 0, \ b = \pi$$

## Hint

Match $\sum f(\bar x_i)\Delta x_i$ with $\int_a^b f(x)\,dx$.

## Solution

With $f(x) = \sin^2 x$ on $[0,\pi]$:
$$\lim_{|P|\to 0}\sum_{i=1}^{n}(\sin\bar{x}_i)^2\Delta x_i = \boxed{\int_0^{\pi}\sin^2 x\,dx}.$$
