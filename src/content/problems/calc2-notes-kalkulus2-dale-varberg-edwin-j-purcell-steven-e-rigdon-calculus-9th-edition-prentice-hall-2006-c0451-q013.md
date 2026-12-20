---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q013"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "8.4 Exercise 1"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q013.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_1^3 \frac{dx}{(x-1)^{1/3}}$$

## Hint

The integrand is unbounded at the left endpoint. Integrate over $[a,3]$ with $a>1$ and let $a \to 1^+$.

## Solution

The integrand blows up as $x \to 1^+$. For $a > 1$,

$$\int_a^3 (x-1)^{-1/3}\,dx = \left[\frac{3}{2}(x-1)^{2/3}\right]_a^3 = \frac{3}{2}\left(2^{2/3} - (a-1)^{2/3}\right).$$

As $a \to 1^+$ the term $(a-1)^{2/3} \to 0$, so the improper integral converges to $\frac{3}{2}2^{2/3} = \frac{3\sqrt[3]{4}}{2}$.