---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q379"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 379
question_label: "13.3 Exercise 34"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, write the given iterated integral as an iterated integral with the order of integration interchanged. Hint: Begin by sketching a region $S$ and representing it in two ways, as in Example 5.

34. $\displaystyle\int_{0}^{2}\int_{y^{2}}^{2y}f(x,y)\,dx\,dy$

## Hint

$S$ is $y^{2}\le x\le 2y$, $0\le y\le 2$.

## Solution

$S=\{(x,y):y^{2}\le x\le 2y,\ 0\le y\le 2\}$. The curves $x=y^{2}$ and $x=2y$ meet at $y=0$ and $y=2$, and for a fixed $x\\in[0,4]$ we have $x/2\le y\le\sqrt{x}$. Hence
$$\int_{0}^{2}\int_{y^{2}}^{2y}f(x,y)\,dx\,dy=\int_{0}^{4}\int_{x/2}^{\sqrt{x}}f(x,y)\,dy\,dx.$$
