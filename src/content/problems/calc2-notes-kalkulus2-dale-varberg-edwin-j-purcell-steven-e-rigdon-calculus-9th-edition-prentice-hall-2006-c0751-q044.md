---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q044"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 13
question_label: "14.4 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q044.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the integrals $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$ taken counterclockwise around the circles $x^2 + y^2 = 36$ and $x^2 + y^2 = 1$ are $30$ and $-20$, respectively. Calculate $\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{k}\,dA$, where $S$ is the region between the circles.

## Hint

The boundary of the annulus is the outer circle counterclockwise plus the inner circle clockwise.

## Solution

The positively oriented boundary of the annular region $S$ consists of the outer circle (radius $6$) traversed counterclockwise and the inner circle (radius $1$) traversed clockwise. The given values are for the counterclockwise directions, so
$$\partial S:\quad \oint = 30 + (-(-20)) = 30 + 20 = 50.$$
By Green's Theorem,
$$\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{k}\,dA = \oint_{\partial S} \mathbf{F}\cdot\mathbf{T}\,ds = \boxed{50}.$$
