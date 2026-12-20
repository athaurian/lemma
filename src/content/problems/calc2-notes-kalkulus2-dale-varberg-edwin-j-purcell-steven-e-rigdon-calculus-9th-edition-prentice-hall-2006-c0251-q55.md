---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q55"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 27
question_label: "4.4 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q55.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int \frac{x\sin\sqrt{x^2 + 4}}{\sqrt{x^2 + 4}}\,dx$$

## Hint

Set $u = \sqrt{x^2 + 4}$, so $du = \frac{x}{\sqrt{x^2+4}}\,dx$.

## Solution

Let $u = \sqrt{x^2+4}$. Then
$$du = \frac{x}{\sqrt{x^2+4}}\,dx,$$
so
$$\int \frac{x\sin\sqrt{x^2+4}}{\sqrt{x^2+4}}\,dx = \int \sin u\,du = -\cos u + C = \boxed{-\cos\sqrt{x^2+4} + C}.$$
