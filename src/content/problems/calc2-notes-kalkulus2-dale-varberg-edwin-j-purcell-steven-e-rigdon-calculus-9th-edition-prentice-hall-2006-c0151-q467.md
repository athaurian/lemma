---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q467
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

Use the Mean Value Theorem to show that
$$|\sin x - \sin y| \le |x - y|$$

## Hint

Apply the MVT to $f(t) = \sin t$ on the interval between $x$ and $y$ and bound $|\cos c| \le 1$.

## Solution

Assume $x < y$. $f(t) = \sin t$ is continuous on $[x,y]$ and differentiable on $(x,y)$, so there is $c \in (x,y)$ with
$$\sin y - \sin x = \cos(c)\,(y - x).$$
Taking absolute values,
$$|\sin y - \sin x| = |\cos c|\,|y - x| \le |y - x|,$$
since $|\cos c| \le 1$. The case $y < x$ is symmetric.

$$\boxed{|\sin x - \sin y| \le |x - y|}$$
