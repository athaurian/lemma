---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q094"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 94
question_label: "12.7 Exercise 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q094.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

24. The period $T$ of a pendulum of length $L$ is given by $T=2\pi\sqrt{L/g}$, where $g$ is the acceleration of gravity. Show that $dT/T=\frac{1}{2}[dL/L-dg/g]$, and use this result to estimate the maximum percentage error in $T$ due to an error of 0.5% in measuring $L$ and 0.3% in measuring $g$.

## Hint

Write $T=2\pi L^{1/2}g^{-1/2}$ and differentiate, or take logarithms first.

## Solution

Since $T=2\pi L^{1/2}g^{-1/2}$,
$$\frac{dT}{T}=\frac12\frac{dL}{L}-\frac12\frac{dg}{g}=\frac12\left(\frac{dL}{L}-\frac{dg}{g}\right).$$
With $|dL/L|\le 0.005$ and $|dg/g|\le 0.003$,
$$\left|\frac{dT}{T}\right|\le\frac12(0.005+0.003)=0.004.$$
So the maximum percentage error in $T$ is about $0.4\%$.