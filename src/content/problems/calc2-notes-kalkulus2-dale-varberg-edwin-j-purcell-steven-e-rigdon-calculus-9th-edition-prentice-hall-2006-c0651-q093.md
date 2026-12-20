---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q093"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 93
question_label: "12.7 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q093.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

23. The radius and height of a right circular cone are measured with errors of at most 2% and 3%, respectively. Use differentials to estimate the maximum percentage error in the calculated volume (see Example 4).

## Hint

For $V=\frac13\pi r^{2}h$, the relative differential is $dV/V=2\,dr/r+dh/h$.

## Solution

For $V=\frac13\pi r^{2}h$,
$$\frac{dV}{V}=2\frac{dr}{r}+\frac{dh}{h}.$$
With $|dr/r|\le 0.02$ and $|dh/h|\le 0.03$,
$$\left|\frac{dV}{V}\right|\le 2(0.02)+0.03=0.07.$$
So the maximum percentage error in the volume is about $7\%$.