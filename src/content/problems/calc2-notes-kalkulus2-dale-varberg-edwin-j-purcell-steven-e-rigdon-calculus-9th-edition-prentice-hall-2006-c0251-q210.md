---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q210"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 13
question_label: "4.7 Concepts Test 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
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

If $\int_a^b [f(x)]^2\,dx = 0$, then $f(x) = 0$ for all $x$ in $[a, b]$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Where can a function be nonzero if the integral of its square is zero?

## Solution

**False.** Since $f^2 \ge 0$, the condition $\int_a^b f^2\,dx = 0$ forces $f$ to vanish at every continuity point of $f$, but $f$ may fail to be zero at isolated discontinuities. On $[0,1]$ take $f(0) = 1$ and $f(x) = 0$ otherwise: $f$ is integrable and $\int_0^1 [f(x)]^2\,dx = 0$, yet $f(0) = 1$. If $f$ is assumed continuous, the conclusion is true.
