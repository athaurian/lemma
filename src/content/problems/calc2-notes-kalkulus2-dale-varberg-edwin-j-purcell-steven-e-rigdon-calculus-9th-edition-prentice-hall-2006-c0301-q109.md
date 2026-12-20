---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q109"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q109.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$y = \frac{1}{2}x^2$, $y = 0$, $x = 4$

## Hint

Integrate $y = x^2/2$ from 0 to 4 for the area, $x\,y$ for $M_y$, and $y^2/2$ for $M_x$.

## Solution

The region lies under the parabola $y = \frac{1}{2}x^2$ from $x = 0$ to $x = 4$. Its area is

$$A = \int_0^4 \frac{x^2}{2}\,dx = \left[\frac{x^3}{6}\right]_0^4 = \frac{64}{6} = \frac{32}{3}.$$

The moments are

$$M_y = \int_0^4 x\cdot\frac{x^2}{2}\,dx = \int_0^4 \frac{x^3}{2}\,dx = \left[\frac{x^4}{8}\right]_0^4 = 32,$$

$$M_x = \frac{1}{2}\int_0^4 \left(\frac{x^2}{2}\right)^2 dx = \frac{1}{8}\int_0^4 x^4\,dx = \frac{1}{8}\cdot\frac{1024}{5} = \frac{128}{5}.$$

Hence

$$\bar{x} = \frac{32}{32/3} = 3, \qquad \bar{y} = \frac{128/5}{32/3} = \frac{128}{5}\cdot\frac{3}{32} = \frac{12}{5}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(3, \frac{12}{5}\right)}$$
