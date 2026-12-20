---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q211"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q211.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

Find the centroid of $R$ in Problem 11.

## Hint

Here $R$ is the region between $y = 4x$ and $y = x^2$. Use $\bar{x} = M_y/A$ and $\bar{y} = M_x/A$.

## Solution

The region is bounded by the line $y = 4x$ above and the parabola $y = x^2$ below for $0 \le x \le 4$, with area $A = \int_0^4 (4x - x^2) dx = \frac{32}{3}$.

$$M_y = \int_0^4 x(4x - x^2)\, dx = \int_0^4 (4x^2 - x^3)\, dx = \left[\frac{4x^3}{3} - \frac{x^4}{4}\right]_0^4 = \frac{256}{3} - 64 = \frac{64}{3},$$

$$M_x = \int_0^4 \frac{1}{2}\left[(4x)^2 - (x^2)^2\right] dx = \frac{1}{2}\int_0^4 (16x^2 - x^4)\, dx = \frac{1}{2}\left[\frac{16x^3}{3} - \frac{x^5}{5}\right]_0^4.$$

$$M_x = \frac{1}{2}\left(\frac{1024}{3} - \frac{1024}{5}\right) = \frac{1}{2}\cdot\frac{2048}{15} = \frac{1024}{15}.$$

Therefore

$$\bar{x} = \frac{64/3}{32/3} = 2, \qquad \bar{y} = \frac{1024/15}{32/3} = \frac{32}{5}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(2, \frac{32}{5}\right)}$$
