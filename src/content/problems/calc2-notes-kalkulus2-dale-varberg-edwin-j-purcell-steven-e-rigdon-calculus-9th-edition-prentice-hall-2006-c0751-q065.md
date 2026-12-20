---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q065"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 4
question_label: "14.5 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q065.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = 2y^2 + z$; $G: z = x^2 - y^2$, $0 \le x^2 + y^2 \le 1$

## Hint

On $G$, $2y^2 + z = x^2 + y^2$. Use polar coordinates.

## Solution

Here $z_x = 2x$, $z_y = -2y$, so $dS = \sqrt{1 + 4x^2 + 4y^2}\,dA = \sqrt{1 + 4r^2}\,dA$. On $G$,
$$2y^2 + z = 2y^2 + x^2 - y^2 = x^2 + y^2 = r^2.$$
Therefore, in polar coordinates over the unit disk,
$$\iint_G = \int_0^{2\pi}\int_0^1 r^2\sqrt{1 + 4r^2}\,r\,dr\,d\theta = 2\pi\int_0^1 r^3\sqrt{1 + 4r^2}\,dr.$$
With $u = 1 + 4r^2$,
$$\int_0^1 r^3\sqrt{1 + 4r^2}\,dr = \frac{1}{32}\int_1^5 (u - 1)\sqrt{u}\,du = \frac{1}{32}\left[\frac{2}{5}u^{5/2} - \frac{2}{3}u^{3/2}\right]_1^5 = \frac{25\sqrt{5} + 1}{120}.$$
Hence the integral equals $\boxed{\dfrac{\pi(25\sqrt{5} + 1)}{60}}$.
