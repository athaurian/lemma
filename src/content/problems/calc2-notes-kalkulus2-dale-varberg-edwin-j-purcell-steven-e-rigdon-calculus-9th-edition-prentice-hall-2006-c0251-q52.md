---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q52"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 24
question_label: "4.4 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q52.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int v(\sqrt[3]{3v^2} + \pi)^{7/8}\,dv$$

## Hint

Set $u = \sqrt[3]{3v^2} + \pi = (3v^2)^{1/3} + \pi$. Then $du = 2v(3v^2)^{-2/3}\,dv$ and $(3v^2)^{2/3} = (u - \pi)^2$, so $v\,dv = \frac12 (u - \pi)^2\,du$.

## Solution

Let $u = (3v^2)^{1/3} + \pi$. Then
$$du = \frac13(3v^2)^{-2/3}\cdot 6v\,dv = 2v(3v^2)^{-2/3}\,dv.$$
Since $(3v^2)^{2/3} = \left((3v^2)^{1/3}\right)^2 = (u - \pi)^2$, we get $v\,dv = \frac12(u-\pi)^2\,du$, hence
$$\int v\,u^{7/8}\,dv = \frac12 \int (u - \pi)^2 u^{7/8}\,du = \frac12 \int \left(u^{23/8} - 2\pi u^{15/8} + \pi^2 u^{7/8}\right)du.$$
Therefore
$$\frac12 \left[\frac{8}{31}u^{31/8} - 2\pi\cdot\frac{8}{23}u^{23/8} + \pi^2\cdot\frac{8}{15}u^{15/8}\right] + C = \boxed{\frac{4}{31}u^{31/8} - \frac{8\pi}{23}u^{23/8} + \frac{4\pi^2}{15}u^{15/8} + C}$$
with $u = \sqrt[3]{3v^2} + \pi$.
