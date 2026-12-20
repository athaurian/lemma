---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q147"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 147
question_label: "12.8 Exercise 47"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q147.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

47. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=\exp(-(x^{2}+y^{2})/4)\sin(x\sqrt{|y|})$; $-5\le x\le 5$, $-5\le y\le 5$; global maximum and global minimum.

## Hint

The factor $\exp(-(x^{2}+y^{2})/4)$ is positive and even in both variables, while $\sin(x\sqrt{|y|})$ is odd in $x$. So the maximum and minimum are opposite in sign, at mirrored points.

## Solution

Because $\exp(-(x^{2}+y^{2})/4)$ is even in $x$ and $\sin(x\sqrt{|y|})$ is odd in $x$,
$$f(-x,y)=-f(x,y),$$
so the global minimum is the negative of the global maximum.

A numerical search on the square, a fine grid followed by local refinement, gives the maximum near
$$(x,y)\approx(1.1281,-0.7977).$$
At that point $x\sqrt{|y|}\approx 1.007$ and
$$f=\exp\left(-\frac{x^{2}+y^{2}}{4}\right)\sin(x\sqrt{|y|})\approx 0.5246.$$
The global minimum is
$$f\approx -0.5246\quad\text{at}\quad (-1.1281,-0.7977).$$
The maximum is not at a point where $\sin(x\sqrt{|y|})=1$, because the exponential factor also decreases as the point moves away from the origin. The exact maximizing point solves a transcendental system and is found numerically.
