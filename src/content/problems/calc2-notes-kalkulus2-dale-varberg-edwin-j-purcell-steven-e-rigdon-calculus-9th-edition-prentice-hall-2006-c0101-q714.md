---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q714
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q714.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 13-18, find the equation of the tangent line at the indicated point (see Example 3).

14. $x^2y^2 + 4xy = 12y$, $(2, 1)$

## Hint

Differentiate implicitly with the Product Rule, substitute the point, and solve for the slope.

## Solution

Differentiate both sides with respect to $x$:

$$2xy^2 + 2x^2yy' + 4y + 4xy' = 12y'.$$

At $(2, 1)$:

$$2(2)(1) + 2(4)(1)y' + 4(1) + 4(2)y' = 12y',$$

$$4 + 8y' + 4 + 8y' = 12y' \iff 8 + 16y' = 12y' \iff y' = -2.$$

The tangent line through $(2, 1)$ with slope $-2$ is

$$y - 1 = -2(x - 2) \iff y = -2x + 5.$$
