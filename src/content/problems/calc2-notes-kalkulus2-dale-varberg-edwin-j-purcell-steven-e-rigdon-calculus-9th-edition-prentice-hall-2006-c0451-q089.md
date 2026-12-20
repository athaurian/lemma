---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q089"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 19
question_label: "8.5 Concepts Test 19"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

$\int_0^\infty \frac{1}{x^p}\,dx$ diverges for all $p > 0$.

## Hint

For $p \ge 1$ the trouble is at $0$, and for $p \le 1$ it is at $\infty$.

## Solution

True. Split at $1$: $\int_0^1 x^{-p}dx$ diverges for $p \ge 1$, and $\int_1^\infty x^{-p}dx$ diverges for $p \le 1$. Every $p > 0$ satisfies one of these, so $\int_0^\infty x^{-p}dx$ always diverges. (For $p > 1$ it converges at infinity but diverges at $0$. For $p \le 1$ it diverges at infinity.)