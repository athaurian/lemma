---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q358
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 58
question_label: '58'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q358.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
has_diagram: false
---

## Problem

A space traveler is moving from left to right along the curve $y = x^2$. When she shuts off the engines, she will continue traveling along the tangent line at the point where she is at that time. At what point should she shut off the engines in order to reach the point $(4, 15)$?

## Hint

The tangent at $(a, a^2)$ is $y = 2ax - a^2$. Require it to pass through $(4, 15)$ and keep the direction of increasing $x$.

## Solution

The tangent line to $y = x^2$ at $(a, a^2)$ is

$$y = 2ax - a^2.$$

It passes through $(4, 15)$ exactly when $15 = 8a - a^2$, that is,

$$a^2 - 8a + 15 = 0 \Rightarrow (a - 3)(a - 5) = 0,$$

so $a = 3$ or $a = 5$. The traveler moves from left to right. From $(3, 9)$ the tangent direction increases $x$ and reaches $(4, 15)$ after one unit of $x$. From $(5, 25)$ the point $(4, 15)$ lies behind her, in the direction of decreasing $x$, so she cannot reach it after shutting off the engines. She should shut off the engines at $(3, 9)$.
