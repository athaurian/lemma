---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q930"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 30
question_label: "8.3 Exercise 30"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q930.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Do Problem 29 assuming that $f(t) = 100{,}000 + 1000t$.

## Hint

Split the integral in two and use $\int_0^{\infty} t e^{-rt}\,dt = 1/r^2$.

## Solution

With $r = 0.08$ and $f(t) = 100{,}000 + 1000t$,

$$FP = \int_0^{\infty} e^{-0.08t}(100{,}000 + 1000t)\,dt = \frac{100{,}000}{0.08} + 1000\cdot\frac{1}{0.08^2}.$$

Therefore

$$FP = 1{,}250{,}000 + 1000 \cdot 156.25 = 1{,}250{,}000 + 156{,}250 = \boxed{1{,}406{,}250}.$$
