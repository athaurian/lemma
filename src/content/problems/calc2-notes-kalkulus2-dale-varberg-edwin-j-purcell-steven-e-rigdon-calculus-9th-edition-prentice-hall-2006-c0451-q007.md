---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q007"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 42
question_label: "8.3 Exercise 42"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q007.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Approximate $\int_0^a \frac{1}{\pi}(1+x^2)^{-1}\,dx$ for $a = 10, 50$, and $100$.

## Hint

The antiderivative is $\frac{1}{\pi}\arctan x$.

## Solution

$$\int_0^a \frac{dx}{\pi(1+x^2)} = \frac{1}{\pi}\arctan a.$$

| $a$ | $\frac{1}{\pi}\arctan a$ |
| --- | --- |
| $10$ | $0.46827$ |
| $50$ | $0.49363$ |
| $100$ | $0.49682$ |

The values approach

$$\int_0^{\infty} \frac{dx}{\pi(1+x^2)} = \frac{1}{\pi}\cdot\frac{\pi}{2} = \frac{1}{2},$$

so the approximations converge to $1/2$ rather slowly.
