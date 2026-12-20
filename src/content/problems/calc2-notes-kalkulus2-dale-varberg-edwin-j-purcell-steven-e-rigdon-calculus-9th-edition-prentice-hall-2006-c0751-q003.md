---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q003"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 3
question_label: "14.3 Exercise 3"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q003.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y) = (45x^4y^2 - 6y^6 + 3)\mathbf{i} + (18x^5y - 12xy^5 + 7)\mathbf{j}$

## Hint

Compute $\partial M/\partial y$ and $\partial N/\partial x$ and compare them term by term.

## Solution

With $M = 45x^4y^2 - 6y^6 + 3$ and $N = 18x^5y - 12xy^5 + 7$,
$$\frac{\partial M}{\partial y} = 90x^4y - 36y^5, \qquad \frac{\partial N}{\partial x} = 90x^4y - 12y^5.$$
Since the two are not equal (they differ by $-24y^5$), $\mathbf{F}$ is not conservative.
