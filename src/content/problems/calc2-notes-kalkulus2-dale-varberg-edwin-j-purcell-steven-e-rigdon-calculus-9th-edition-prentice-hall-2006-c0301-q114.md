---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q114.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$x = y^2$, $x = 2$

## Hint

It is easier to slice horizontally: the region is symmetric about the $x$-axis, so $\bar{y} = 0$. For $\bar{x}$ integrate $\frac{1}{2}(x_{\text{right}}^2 - x_{\text{left}}^2)$ with respect to $y$.

## Solution

The region lies between $x = y^2$ and $x = 2$, with $y$ from $-\sqrt{2}$ to $\sqrt{2}$. It is symmetric about the $x$-axis, so $\bar{y} = 0$. Its area is

$$A = \int_{-\sqrt{2}}^{\sqrt{2}} (2 - y^2)\,dy = 2\left[2y - \frac{y^3}{3}\right]_0^{\sqrt{2}} = 2\left(2\sqrt{2} - \frac{2\sqrt{2}}{3}\right) = \frac{8\sqrt{2}}{3}.$$

The moment about the $y$-axis is

$$M_y = \int_{-\sqrt{2}}^{\sqrt{2}} \frac{(2)^2 - (y^2)^2}{2}\,dy = \int_{-\sqrt{2}}^{\sqrt{2}} \frac{4 - y^4}{2}\,dy = \left[2y - \frac{y^5}{10}\right]_{-\sqrt{2}}^{\sqrt{2}} = 2\left(2\sqrt{2} - \frac{4\sqrt{2}}{10}\right) = \frac{16\sqrt{2}}{5}.$$

Hence

$$\bar{x} = \frac{M_y}{A} = \frac{16\sqrt{2}/5}{8\sqrt{2}/3} = \frac{16}{5}\cdot\frac{3}{8} = \frac{6}{5}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{6}{5}, 0\right)}$$
