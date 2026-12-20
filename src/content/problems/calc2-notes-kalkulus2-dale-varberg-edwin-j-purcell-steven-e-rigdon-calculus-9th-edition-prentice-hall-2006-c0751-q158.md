---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 9
question_label: "Sample Test Problem 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q158.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\oint_C xy\,dx + (x^2 + y^2)\,dy$ if
(a) $C$ is the square path $(0, 0)$ to $(1, 0)$ to $(1, 1)$ to $(0, 1)$ to $(0, 0)$;
(b) $C$ is the triangular path $(0, 0)$ to $(2, 0)$ to $(2, 1)$ to $(0, 0)$;
(c) $C$ is the circle $x^2 + y^2 = 1$ traversed in the clockwise direction.

## Hint

By Green's Theorem the integral is $\iint_S x\,dA$ for the counterclockwise orientation, and the negative of that for clockwise.

## Solution

By Green's Theorem, for a counterclockwise simple closed curve,
$$\oint_C xy\,dx + (x^2 + y^2)\,dy = \iint_S (2x - x)\,dA = \iint_S x\,dA.$$

(a) Square $[0,1]^2$: $\iint x\,dA = 1/2$.

(b) Triangle $0 \le x \le 2$, $0 \le y \le x/2$: $\displaystyle\iint x\,dA = \int_0^2 x\cdot\frac{x}{2}\,dx = \frac{4}{3}$.

(c) For the circle traversed clockwise the orientation reverses and $\iint_S x\,dA = 0$ over the disk anyway, so the value is $0$.
