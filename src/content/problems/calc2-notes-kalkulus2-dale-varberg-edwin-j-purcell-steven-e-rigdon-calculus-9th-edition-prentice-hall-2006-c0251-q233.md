---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q233"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 36
question_label: "4.7 Concepts Test 36"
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

If $f(x) \le g(x)$ on $[a, b]$, then $\int_a^b |f(x)|\,dx \le \int_a^b |g(x)|\,dx$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Absolute values destroy the inequality, so try negative values.

## Solution

**False.** On $[0,1]$ take $f(x) = -2$ and $g(x) = 0$: then $f \le g$, but
$$\int_0^1 |f(x)|\,dx = 2 > 0 = \int_0^1 |g(x)|\,dx.$$
