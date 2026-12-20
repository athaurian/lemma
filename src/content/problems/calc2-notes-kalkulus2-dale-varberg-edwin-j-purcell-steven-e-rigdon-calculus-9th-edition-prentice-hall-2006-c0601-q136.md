---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q136"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps118"
question_number: 37
question_label: "11.8 Exercise 37"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q136.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 617 / book p. 608)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the spiral $\mathbf{r} = t\cos t\,\mathbf{i}+t\sin t\,\mathbf{j}+t\,\mathbf{k}$ lies on the circular cone $x^2+y^2-z^2 = 0$. On what surface does the spiral $\mathbf{r} = 3t\cos t\,\mathbf{i}+t\sin t\,\mathbf{j}+t\,\mathbf{k}$ lie?

## Hint

Compute $x^2+y^2$ for each spiral and compare with $z^2$.

## Solution

For the first spiral, $x^2+y^2 = t^2\cos^2t + t^2\sin^2t = t^2$ and $z^2 = t^2$, so $x^2+y^2-z^2 = 0$: it lies on the circular cone.

For the second, $x^2+y^2 = 9t^2\cos^2t + t^2\sin^2t$ while $z^2 = t^2$, so the spiral lies on

$$\frac{x^2}{9}+y^2-z^2 = 0,$$

an elliptic cone with axis the $z$-axis.
