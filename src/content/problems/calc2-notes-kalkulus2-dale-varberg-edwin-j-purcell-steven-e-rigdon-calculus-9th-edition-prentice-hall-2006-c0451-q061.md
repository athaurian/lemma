---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q061"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 49
question_label: "8.4 Exercise 49"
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

Use the Comparison Test of Problem 46 to determine whether $\int_1^\infty \frac{1}{x^2\ln(x+1)}\,dx$ converges or diverges.

## Hint

For $x \ge 1$, $\ln(x+1) \ge \ln 2 > 0$, so compare with $1/x^2$.

## Solution

For $x \ge 1$, $\ln(x+1) \ge \ln 2 > 0$, so

$$0 \le \frac{1}{x^2\ln(x+1)} \le \frac{1}{x^2\ln 2}.$$

Since $\int_1^\infty \frac{dx}{x^2} = 1$ converges, so does $\int_1^\infty \frac{dx}{x^2\ln 2}$. By the Comparison Test, $\int_1^\infty \frac{dx}{x^2\ln(x+1)}$ converges.