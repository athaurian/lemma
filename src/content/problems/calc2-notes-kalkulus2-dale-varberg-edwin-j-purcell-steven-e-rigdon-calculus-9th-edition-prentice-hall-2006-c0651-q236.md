---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 236
question_label: "Sample Test Problem 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q236.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

A rectangular box whose edges are parallel to the coordinate axes is inscribed in the ellipsoid $36x^{2}+4y^{2}+9z^{2}=36$. What is the greatest possible volume for such a box?

## Hint

If a vertex is $(a,b,c)$ with $a,b,c>0$, then $V=8abc$ and $36a^{2}+4b^{2}+9c^{2}=36$.

## Solution

Let $(a,b,c)$, $a,b,c>0$, be the vertex in the first octant. Then
$$V=8abc\quad\text{subject to}\quad 36a^{2}+4b^{2}+9c^{2}=36.$$
Maximize $V^{2}=64a^{2}b^{2}c^{2}$. By AM-GM applied to the three terms $36a^{2}$, $4b^{2}$, $9c^{2}$ with fixed sum $36$,
$$36a^{2}\cdot 4b^{2}\cdot 9c^{2}\le\left(\frac{36}{3}\right)^{3}=12^{3},$$
with equality when $36a^{2}=4b^{2}=9c^{2}=12$. Thus $a^{2}=\frac{1}{3}$, $b^{2}=3$, $c^{2}=\frac{4}{3}$, and
$$V_{\max}=8\cdot\frac{1}{\sqrt{3}}\cdot\sqrt{3}\cdot\frac{2}{\sqrt{3}}=\frac{16}{\sqrt{3}}=\frac{16\sqrt{3}}{3}.$$
