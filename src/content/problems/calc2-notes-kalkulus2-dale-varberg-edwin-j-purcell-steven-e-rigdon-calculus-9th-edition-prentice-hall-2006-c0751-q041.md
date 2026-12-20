---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q041"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 10
question_label: "14.4 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q041.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use the vector forms of Green's Theorem to calculate (a) $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds$ and (b) $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = ay\mathbf{i} + bx\mathbf{j}$; $C$ as in Problem 9.

## Hint

This field has zero divergence but nonzero curl unless $a = b$.

## Solution

Here $\mathbf{F} = ay\,\mathbf{i} + bx\,\mathbf{j}$, so
$$\operatorname{div}\mathbf{F} = 0, \qquad \operatorname{curl}\mathbf{F}\cdot\mathbf{k} = b - a.$$
(a) $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_S 0\,dA = \boxed{0}$.

(b) $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S (b - a)\,dA = \boxed{b - a}$, the area of the unit square being $1$.
