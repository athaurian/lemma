---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q052"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 21
question_label: "14.4 Exercise 21"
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

Let the piecewise smooth, simple closed curve $C$ be the boundary of a region $S$ in the $xy$-plane. Modify the argument in Example 2 to show that
$$A(S) = \oint_C (-y)\,dx = \oint_C x\,dy$$

## Hint

Apply Green's Theorem to $M = -y$, $N = 0$ and then to $M = 0$, $N = x$.

## Solution

Apply Green's Theorem to $\mathbf{F} = -y\,\mathbf{i}$ (so $M = -y$, $N = 0$):
$$\oint_C (-y)\,dx = \iint_S \left(0 - \frac{\partial(-y)}{\partial y}\right)dA = \iint_S 1\,dA = A(S).$$
Apply it again to $\mathbf{F} = x\,\mathbf{j}$ (so $M = 0$, $N = x$):
$$\oint_C x\,dy = \iint_S \left(\frac{\partial x}{\partial x} - 0\right)dA = \iint_S 1\,dA = A(S).$$
Hence both integrals equal the area of $S$.
