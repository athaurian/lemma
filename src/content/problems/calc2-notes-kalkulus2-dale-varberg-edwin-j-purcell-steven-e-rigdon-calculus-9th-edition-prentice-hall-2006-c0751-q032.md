---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q032"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 1
question_label: "14.4 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q032.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Green's Theorem to evaluate the given line integral. Begin by sketching the region $S$.

$\oint_C 2xy\,dx + y^2\,dy$, where $C$ is the closed curve formed by $y = x/2$ and $y = \sqrt{x}$ between $(0, 0)$ and $(4, 2)$

## Hint

The region is $0 \le x \le 4$ with $x/2 \le y \le \sqrt{x}$. Green's Theorem turns the line integral into $\iint_S (N_x - M_y)\,dA$.

## Solution

Here $M = 2xy$ and $N = y^2$, so
$$\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y} = 0 - 2x = -2x.$$
The region is bounded below by $y = x/2$ and above by $y = \sqrt{x}$ for $0 \le x \le 4$. By Green's Theorem,
$$\oint_C 2xy\,dx + y^2\,dy = \iint_S (-2x)\,dA = -2\int_0^4 x\left(\sqrt{x} - \frac{x}{2}\right)dx.$$
Now
$$\int_0^4 \left(x^{3/2} - \frac{x^2}{2}\right)dx = \frac{2}{5}(4)^{5/2} - \frac{(4)^3}{6} = \frac{64}{5} - \frac{32}{3} = \frac{32}{15}.$$
Therefore the integral equals $-2\cdot\dfrac{32}{15} = \boxed{-\dfrac{64}{15}}$.

The region $S$ is the sliver between the parabola $y = \sqrt{x}$ and the line $y = x/2$, meeting at $(0, 0)$ and $(4, 2)$.
