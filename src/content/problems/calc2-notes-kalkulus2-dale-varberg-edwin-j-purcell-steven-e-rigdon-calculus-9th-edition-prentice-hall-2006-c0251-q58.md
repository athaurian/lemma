---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q58"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 30
question_label: "4.4 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q58.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int x^6(7x^7 + \pi)^8\sin[(7x^7 + \pi)^9]\,dx$$

## Hint

Set $u = (7x^7 + \pi)^9$. Then $du = 441x^6(7x^7+\pi)^8\,dx$.

## Solution

Let $u = (7x^7+\pi)^9$. Then
$$du = 9(7x^7+\pi)^8\cdot 49x^6\,dx = 441x^6(7x^7+\pi)^8\,dx,$$
so
$$\int x^6(7x^7+\pi)^8\sin[(7x^7+\pi)^9]\,dx = \frac1{441}\int \sin u\,du = \boxed{-\frac1{441}\cos[(7x^7+\pi)^9] + C}.$$
