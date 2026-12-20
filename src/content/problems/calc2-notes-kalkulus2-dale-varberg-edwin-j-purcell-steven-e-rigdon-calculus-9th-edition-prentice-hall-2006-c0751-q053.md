---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q053"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 22
question_label: "14.4 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Let $S$ and $C$ be as in Problem 21. Show that the moments $M_x$ and $M_y$ about the $x$- and $y$-axes are given by
$$M_x = -\frac{1}{2}\oint_C y^2\,dx, \qquad M_y = \frac{1}{2}\oint_C x^2\,dy$$

## Hint

$M_x = \iint_S y\,dA$ and $M_y = \iint_S x\,dA$. Choose the line integral whose double integral is exactly that.

## Solution

For $M_x = \iint_S y\,dA$, apply Green's Theorem to $M = y^2$, $N = 0$:
$$\oint_C y^2\,dx = \iint_S \left(0 - 2y\right)dA = -2M_x,$$
so $M_x = -\frac{1}{2}\oint_C y^2\,dx$.

For $M_y = \iint_S x\,dA$, apply Green's Theorem to $M = 0$, $N = x^2$:
$$\oint_C x^2\,dy = \iint_S 2x\,dA = 2M_y,$$
so $M_y = \frac{1}{2}\oint_C x^2\,dy$.
