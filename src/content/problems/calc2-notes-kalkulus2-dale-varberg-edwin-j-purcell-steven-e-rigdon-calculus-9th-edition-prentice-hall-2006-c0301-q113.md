---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$y = x^2$, $y = x + 3$

## Hint

The curves meet at $x = \frac{1 \pm \sqrt{13}}{2}$, and the line is on top. The width of the region is $-\left(x - \frac{1-\sqrt{13}}{2}\right)\left(x - \frac{1+\sqrt{13}}{2}\right)$, which makes the area integral easy.

## Solution

Set $x^2 = x + 3$, so $x^2 - x - 3 = 0$ and $x = \frac{1 \pm \sqrt{13}}{2}$. On this interval the line $y = x + 3$ lies above the parabola. The area is

$$A = \int_{x_1}^{x_2} (x + 3 - x^2)\,dx = \frac{(x_2 - x_1)^3}{6} = \frac{(\sqrt{13})^3}{6} = \frac{13\sqrt{13}}{6},$$

using that $x + 3 - x^2 = -(x - x_1)(x - x_2)$ and $\int_{x_1}^{x_2}(x-x_1)(x_2-x)\,dx = \frac{(x_2-x_1)^3}{6}$.

Shift to $u = x - \frac{1}{2}$, so $x = u + \frac{1}{2}$ and $u$ runs from $-\frac{\sqrt{13}}{2}$ to $\frac{\sqrt{13}}{2}$. Then

$$x + 3 - x^2 = \frac{13}{4} - u^2.$$

The moment about the $y$-axis is

$$M_y = \int x\left(\frac{13}{4} - u^2\right)du = \int \left(u + \frac{1}{2}\right)\left(\frac{13}{4} - u^2\right)du = \int u\left(\frac{13}{4} - u^2\right)du + \frac{1}{2}\int \left(\frac{13}{4} - u^2\right)du.$$

The first integral vanishes by symmetry over $\left[-\frac{\sqrt{13}}{2}, \frac{\sqrt{13}}{2}\right]$, so $M_y = \frac{A}{2}$ and $\bar{x} = \frac{1}{2}$.

For the moment about the $x$-axis,

$$M_x = \frac{1}{2}\int \left((x+3)^2 - x^4\right)dx = \frac{1}{2}\int \left(\left(u + \frac{7}{2}\right)^2 - \left(u + \frac{1}{2}\right)^4\right)du.$$

Expanding,

$$\left(u + \frac{7}{2}\right)^2 - \left(u + \frac{1}{2}\right)^4 = -u^4 - 2u^3 - \frac{u^2}{2} + \frac{13u}{2} + \frac{195}{16}.$$

Odd powers integrate to zero, and with $c = \frac{\sqrt{13}}{2}$,

$$M_x = \frac{1}{2}\cdot 2\left[-\frac{c^5}{5} - \frac{c^3}{6} + \frac{195c}{16}\right] = \sqrt{13}\left[-\frac{169}{160} - \frac{13}{48} + \frac{195}{32}\right] = \sqrt{13}\cdot\frac{143}{30} = \frac{143\sqrt{13}}{30}.$$

Hence

$$\bar{y} = \frac{M_x}{A} = \frac{143\sqrt{13}/30}{13\sqrt{13}/6} = \frac{143}{30}\cdot\frac{6}{13} = \frac{11}{5}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{1}{2}, \frac{11}{5}\right)}$$
