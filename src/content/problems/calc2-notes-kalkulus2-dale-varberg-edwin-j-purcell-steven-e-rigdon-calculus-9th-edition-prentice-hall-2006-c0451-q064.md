---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q064"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 52
question_label: "8.4 Exercise 52"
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

Using Problem 50, prove that $\int_0^1 x^{n-1}e^{-x}\,dx$ converges for $n > 0$.

## Hint

On $(0,1]$, $e^{-x} \le 1$, so compare with $x^{n-1}$.

## Solution

For $0 < x \le 1$ we have $0 \le x^{n-1}e^{-x} \le x^{n-1}$ because $e^{-x} \le 1$. The comparison integral is

$$\int_0^1 x^{n-1}\,dx = \left[\frac{x^n}{n}\right]_0^1 = \frac{1}{n},$$

which is finite for $n > 0$. By the Comparison Test for infinite integrands (Problem 50), $\int_0^1 x^{n-1}e^{-x}dx$ converges for $n > 0$.