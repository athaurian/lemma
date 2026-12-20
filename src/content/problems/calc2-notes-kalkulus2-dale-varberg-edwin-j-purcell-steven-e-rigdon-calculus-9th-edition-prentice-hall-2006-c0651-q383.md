---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q383"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 383
question_label: "13.3 Exercise 38"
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

38. $\displaystyle\int_{-1}^{0}\int_{-\sqrt{y+1}}^{\sqrt{y+1}}f(x,y)\,dx\,dy$

## Hint

$S$ is the region $-1\le y\le 0$, $|x|\le\sqrt{y+1}$, that is, $x^{2}-1\le y\le 0$.

## Solution

$S=\{(x,y):-1\le y\le 0,\ |x|\le\sqrt{y+1}\}=\{(x,y):x^{2}-1\le y\le 0,\ -1\le x\le 1\}$, so
$$\int_{-1}^{0}\int_{-\sqrt{y+1}}^{\sqrt{y+1}}f(x,y)\,dx\,dy=\int_{-1}^{1}\int_{x^{2}-1}^{0}f(x,y)\,dy\,dx.$$
