---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q059"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 47
question_label: "8.4 Exercise 47"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Use the Comparison Test of Problem 46 to show that $\int_1^\infty e^{-x^2}\,dx$ converges. Hint: $e^{-x^2} \le e^{-x}$ on $[1,\infty)$.

## Hint

For $x \ge 1$, $x^2 \ge x$, so $e^{-x^2} \le e^{-x}$.

## Solution

For $x \ge 1$ we have $x^2 \ge x$, so $e^{-x^2} \le e^{-x}$, and both functions are positive. The comparison integral converges:

$$\int_1^\infty e^{-x}\,dx = \left[-e^{-x}\right]_1^\infty = e^{-1}.$$

By the Comparison Test, $\int_1^\infty e^{-x^2}dx$ converges.