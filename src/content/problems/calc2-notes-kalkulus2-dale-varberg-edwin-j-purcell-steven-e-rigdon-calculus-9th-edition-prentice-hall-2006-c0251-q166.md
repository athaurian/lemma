---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q166"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 60
question_label: "4.5 Exercise 60"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 260)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove the Symmetry Theorem for the case of odd functions.

## Hint

Split $\int_{-a}^a = \int_{-a}^0+\int_0^a$ and substitute $u = -x$ in the first integral.

## Solution

Let $f$ be odd: $f(-x) = -f(x)$. Then
$$\int_{-a}^a f(x)\,dx = \int_{-a}^0 f(x)\,dx+\int_0^a f(x)\,dx.$$
In the first integral substitute $u = -x$, $dx = -du$:
$$\int_{-a}^0 f(x)\,dx = \int_a^0 f(-u)(-du) = \int_0^a f(-u)\,du = -\int_0^a f(u)\,du.$$
The two pieces cancel, so $\int_{-a}^a f(x)\,dx = 0$. $\blacksquare$
