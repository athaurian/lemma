---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q066"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 54
question_label: "8.4 Exercise 54"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q066.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Evaluate $\int_0^\infty x^{n-1}e^{-x}\,dx$ for $n = 1, 2, 3, 4$, and $5$, thereby confirming Problem 53(c).

## Hint

These are $\Gamma(1)$ through $\Gamma(5)$.

## Solution

These are $\Gamma(1)$ through $\Gamma(5)$, and $\Gamma(n+1) = n!$ gives, in order, $0! = 1$, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$. Concretely, for $n=3$,

$$\int_0^\infty x^2e^{-x}dx = \left[-(x^2+2x+2)e^{-x}\right]_0^\infty = 2,$$

and similarly the values are $1, 1, 2, 6, 24$. This confirms $\Gamma(n+1) = n!$.