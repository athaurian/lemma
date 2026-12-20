---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q62"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 34
question_label: "4.4 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q62.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int x^{-4}\sec^2(x^{-3} + 1)\sqrt[4]{\tan(x^{-3} + 1)}\,dx$$

## Hint

Set $u = \tan(x^{-3} + 1)$, so $du = -3x^{-4}\sec^2(x^{-3}+1)\,dx$.

## Solution

Let $u = \tan(x^{-3}+1)$. Then
$$du = \sec^2(x^{-3}+1)\cdot(-3x^{-4})\,dx,$$
so
$$\int x^{-4}\sec^2(x^{-3}+1)u^{1/4}\,dx = -\frac13\int u^{1/4}\,du = -\frac13\cdot\frac45 u^{5/4} + C = \boxed{-\frac4{15}\tan^{5/4}(x^{-3}+1) + C}.$$
