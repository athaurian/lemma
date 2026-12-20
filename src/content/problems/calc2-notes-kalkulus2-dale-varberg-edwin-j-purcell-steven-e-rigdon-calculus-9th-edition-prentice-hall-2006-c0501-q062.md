---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q062"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 22
question_label: "9.9 Exercise 22"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q062.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$\cos(x - \pi)$$

## Hint

$\cos(x-\pi)=-\cos x$, so expand $-\cos x$.

## Solution

The Maclaurin series begins

$$\cos(x - \pi) = -1 + \frac{x^2}{2} - \frac{x^4}{24} + \cdots$$

so the four polynomials are

$$P_1(x)=-1,\quad P_2(x)=P_3(x)=-1+\frac{x^2}{2},\quad P_4(x)=-1+\frac{x^2}{2}-\frac{x^4}{24}.$$

Plotted on the same axes: $P_1=-1$ is the horizontal tangent at $(0,-1)$, $P_2=P_3$ is an upward parabola, and $P_4$ adds the quartic correction. The function oscillates with period $2\pi$ while the polynomials grow without bound.
