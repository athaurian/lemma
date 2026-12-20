---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q151"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 45
question_label: "4.5 Exercise 45"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How does $\int_{-a}^{a}f(x)\,dx$ compare with $\int_0^a f(x)\,dx$ when $f$ is an even function? An odd function?

## Hint

Split at $0$ and substitute $u = -x$ in the left half.

## Solution

Write $\int_{-a}^a f = \int_{-a}^0 f + \int_0^a f$ and substitute $u = -x$ in the first piece: $\int_{-a}^0 f(x)\,dx = \int_0^a f(-u)\,du$.

- If $f$ is even, $f(-u) = f(u)$, so $\int_{-a}^a f = 2\int_0^a f$.
- If $f$ is odd, $f(-u) = -f(u)$, so $\int_{-a}^a f = 0$.

Thus the symmetric integral is $\boxed{\text{twice }\int_0^a f\text{ for even }f,\ \text{and } 0\text{ for odd }f}$.
