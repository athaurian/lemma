---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q205"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q205.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

Problems 1-7 refer to the plane region $R$ bounded by the curve $y = x - x^2$ and the $x$-axis (Figure 1).

Find the coordinates of the centroid of $R$.

## Hint

Use $\bar{x} = M_y/A$ and $\bar{y} = M_x/A$, with vertical strips from the $x$-axis up to the curve.

## Solution

The area is $A = \int_0^1 (x - x^2) dx = \frac{1}{6}$. The moments about the axes are

$$M_y = \int_0^1 x(x - x^2)\, dx = \int_0^1 (x^2 - x^3)\, dx = \frac{1}{3} - \frac{1}{4} = \frac{1}{12},$$

$$M_x = \int_0^1 \frac{1}{2}(x - x^2)^2\, dx = \frac{1}{2}\int_0^1 (x^2 - 2x^3 + x^4)\, dx = \frac{1}{2}\left(\frac{1}{3} - \frac{1}{2} + \frac{1}{5}\right) = \frac{1}{2}\cdot\frac{1}{30} = \frac{1}{60}.$$

Therefore

$$\bar{x} = \frac{M_y}{A} = \frac{1/12}{1/6} = \frac{1}{2}, \qquad \bar{y} = \frac{M_x}{A} = \frac{1/60}{1/6} = \frac{1}{10}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{1}{2}, \frac{1}{10}\right)}$$
