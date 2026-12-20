---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q064"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 3
question_label: "14.5 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q064.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = x + y$; $G: z = \sqrt{4 - x^2}$, $0 \le x \le \sqrt{3}$, $0 \le y \le 1$

## Hint

$z_y = 0$ and $1 + z_x^2$ simplifies to $4/(4 - x^2)$.

## Solution

Here $z_x = -x/\sqrt{4 - x^2}$ and $z_y = 0$, so
$$dS = \sqrt{1 + \frac{x^2}{4 - x^2}}\,dA = \frac{2}{\sqrt{4 - x^2}}\,dA.$$
Thus
$$\iint_G (x + y)\,dS = 2\int_0^{\sqrt{3}}\frac{1}{\sqrt{4 - x^2}}\left(\int_0^1 (x + y)\,dy\right)dx = 2\int_0^{\sqrt{3}}\frac{x + 1/2}{\sqrt{4 - x^2}}\,dx.$$
Now $\int \frac{x\,dx}{\sqrt{4 - x^2}} = -\sqrt{4 - x^2}$ and $\int \frac{dx}{\sqrt{4 - x^2}} = \sin^{-1}\frac{x}{2}$, so
$$\iint_G = 2\left[-\sqrt{4 - x^2} + \frac{1}{2}\sin^{-1}\frac{x}{2}\right]_0^{\sqrt{3}} = 2\left((-1 + \frac{\pi}{6}) - (-2)\right) = \boxed{2 + \frac{\pi}{3}}.
