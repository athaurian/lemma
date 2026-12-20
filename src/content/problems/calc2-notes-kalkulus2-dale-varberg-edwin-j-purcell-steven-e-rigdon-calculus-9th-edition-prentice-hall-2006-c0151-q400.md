---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q400
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q400.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Graph $y = \sin x$ and its linear approximation $L(x) = x$ at $x = 0$.

## Hint

The linear approximation at $x=0$ is $L(x) = \sin(0) + \cos(0)\,x = x$: the tangent line to $y = \sin x$ at the origin. Compare the two graphs near $0$.

## Solution

At $x = 0$: $\sin 0 = 0$ and $(\sin x)' = \cos x$ has value $1$. So the linear approximation is
$$L(x) = 0 + 1\cdot(x - 0) = x,$$
the tangent line at the origin.

Graphs: near $x=0$ the curve $y = \sin x$ and the line $y = x$ are almost indistinguishable, both passing through $(0,0)$ with slope 1. Away from the origin they separate: since $\sin x \le x$ for $x \ge 0$ (with equality only at $x=0$), the sine curve lies below the line $y = x$ for $x > 0$ and above it for $x < 0$. The sine curve oscillates between $-1$ and $1$ forever, while the line keeps rising.

$$\boxed{L(x) = x, \text{ and } \sin x \le x \text{ for } x \ge 0, \quad \sin x \ge x \text{ for } x \le 0}$$
