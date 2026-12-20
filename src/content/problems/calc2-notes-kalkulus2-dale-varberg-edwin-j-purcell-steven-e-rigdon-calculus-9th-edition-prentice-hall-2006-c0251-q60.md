---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q60"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 32
question_label: "4.4 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q60.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int x^6\sin(3x^7 + 9)\sqrt[3]{\cos(3x^7 + 9)}\,dx$$

## Hint

Set $u = \cos(3x^7 + 9)$, so $du = -21x^6\sin(3x^7+9)\,dx$.

## Solution

Let $u = \cos(3x^7+9)$. Then $du = -21x^6\sin(3x^7+9)\,dx$, so
$$\int x^6\sin(3x^7+9)u^{1/3}\,dx = -\frac1{21}\int u^{1/3}\,du = -\frac1{21}\cdot\frac34 u^{4/3} + C = \boxed{-\frac1{28}\cos^{4/3}(3x^7+9) + C}.$$
