---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q56"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 28
question_label: "4.4 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q56.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int \frac{z\cos(\sqrt[3]{z^2 + 3})}{(\sqrt[3]{z^2 + 3})^2}\,dz$$

## Hint

Set $u = \sqrt[3]{z^2 + 3} = (z^2+3)^{1/3}$, so $du = \frac{2z}{3}(z^2+3)^{-2/3}\,dz$.

## Solution

Let $u = (z^2+3)^{1/3}$. Then
$$du = \frac13(z^2+3)^{-2/3}\cdot 2z\,dz = \frac{2z}{3(z^2+3)^{2/3}}\,dz,$$
so $\frac{z\,dz}{(z^2+3)^{2/3}} = \frac32\,du$ and
$$\int \cos(u)\,\frac{z\,dz}{(z^2+3)^{2/3}} = \frac32 \int \cos u\,du = \frac32 \sin u + C = \boxed{\frac32 \sin\sqrt[3]{z^2+3} + C}.$$
