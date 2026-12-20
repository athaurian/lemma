---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q033"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 2
question_label: "14.4 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q033.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Green's Theorem to evaluate the given line integral. Begin by sketching the region $S$.

$\oint_C \sqrt{y}\,dx + \sqrt{x}\,dy$, where $C$ is the closed curve formed by $y = 0$, $x = 2$, and $y = x^2/2$

## Hint

The region is $0 \le x \le 2$, $0 \le y \le x^2/2$. The double integral is improper at the origin but converges.

## Solution

Here $M = \sqrt{y}$ and $N = \sqrt{x}$, so
$$\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y} = \frac{1}{2\sqrt{x}} - \frac{1}{2\sqrt{y}}.$$
By Green's Theorem, with $S:\ 0 \le x \le 2$, $0 \le y \le x^2/2$,
$$\oint_C = \int_0^2\int_0^{x^2/2}\left(\frac{1}{2\sqrt{x}} - \frac{1}{2\sqrt{y}}\right)dy\,dx.$$
The inner integral is
$$\frac{x^2}{4\sqrt{x}} - \sqrt{\frac{x^2}{2}} = \frac{x^{3/2}}{4} - \frac{x}{\sqrt{2}}.$$
Then
$$\int_0^2\left(\frac{x^{3/2}}{4} - \frac{x}{\sqrt{2}}\right)dx = \frac{2}{5}\sqrt{2} - \sqrt{2} = \boxed{-\frac{3\sqrt{2}}{5}}.$$

The region $S$ lies under the parabola $y = x^2/2$, above the $x$-axis, between $x = 0$ and $x = 2$.
