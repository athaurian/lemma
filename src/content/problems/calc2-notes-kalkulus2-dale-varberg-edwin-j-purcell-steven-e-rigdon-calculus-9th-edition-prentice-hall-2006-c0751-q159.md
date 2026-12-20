---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 10
question_label: "Sample Test Problem 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q159.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate the flux of $\mathbf{F} = x\mathbf{i} + y\mathbf{j}$ across the square curve $C$ with vertices $(1, 1)$, $(-1, 1)$, $(-1, -1)$, and $(1, -1)$; that is, calculate $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds$.

## Hint

The vertices are listed counterclockwise, so use the outward normal. $\operatorname{div}\mathbf{F} = 2$.

## Solution

The curve is traversed counterclockwise, so $\mathbf{n}$ is the outward normal. With $\operatorname{div}\mathbf{F} = 2$ and the square of area $4$,
$$\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_S 2\,dA = \boxed{8}.
