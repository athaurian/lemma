---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q152"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 46
question_label: "4.5 Exercise 46"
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

Prove (by a substitution) that
$$\int_a^b f(-x)\,dx = \int_{-b}^{-a}f(x)\,dx.$$

## Hint

Substitute $u = -x$, so $dx = -du$, and swap the limits.

## Solution

Let $u = -x$, so $dx = -du$. When $x = a$, $u = -a$; when $x = b$, $u = -b$. Then
$$\int_a^b f(-x)\,dx = \int_{-a}^{-b}f(u)(-du) = \int_{-b}^{-a}f(u)\,du = \int_{-b}^{-a}f(x)\,dx. \qquad\blacksquare$$
