---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q211"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 14
question_label: "4.7 Concepts Test 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $a > x$ and $G(x) = \int_a^x f(z)\,dz$, then $G'(x) = -f(x)$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Differentiate the integral with respect to its upper limit.

## Solution

**False.** By the Fundamental Theorem of Calculus, $G'(x) = f(x)$ for every $x$ in the interval. The hypothesis $a > x$ does not change the sign. For instance, with $a = 1$, $f(z) = 1$ and $x = 0$: $G(x) = x - 1$, so $G'(x) = 1 = f(x)$, not $-1$.
