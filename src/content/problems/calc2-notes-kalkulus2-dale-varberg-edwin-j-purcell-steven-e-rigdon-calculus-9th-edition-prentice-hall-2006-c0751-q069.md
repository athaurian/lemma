---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q069"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 8
question_label: "14.5 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q069.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = z$; $G$ is the tetrahedron bounded by the coordinate planes and the plane $4x + 8y + 2z = 16$.

## Hint

Treat $G$ as the four faces of the tetrahedron. On the $xy$-plane face $z = 0$, so only three faces contribute.

## Solution

The tetrahedron has vertices $(4, 0, 0)$, $(0, 2, 0)$, $(0, 0, 8)$ and the origin. Take the four faces.

- $z = 0$: $g = 0$, contributing $0$.
- $x = 0$: the triangle $0 \le y \le 2$, $0 \le z \le 8 - 4y$ with $dS = dy\,dz$. Then $\iint z\,dy\,dz = \int_0^2 \frac{(8 - 4y)^2}{2}dy = \frac{64}{3}$.
- $y = 0$: the triangle $0 \le x \le 4$, $0 \le z \le 8 - 2x$ with $dS = dx\,dz$. Then $\iint z\,dz\,dx = \int_0^4 \frac{(8 - 2x)^2}{2}dx = \frac{128}{3}$.
- Slanted face: $z = 8 - 4x - 2y$ over the triangle $x \ge 0$, $y \ge 0$, $4x + 8y \le 16$, with $dS = \sqrt{1 + 16 + 4}\,dA = \sqrt{21}\,dA$. The centroid is $(\frac{4}{3}, \frac{2}{3})$ and the area is $4$, so $\iint z\,dS = \sqrt{21}\cdot 4\cdot\left(8 - \frac{16}{3} - \frac{4}{3}\right) = \frac{16\sqrt{21}}{3}$.

Adding, $\iint_G z\,dS = \frac{64}{3} + \frac{128}{3} + \frac{16\sqrt{21}}{3} = \boxed{64 + \frac{16\sqrt{21}}{3}}$.
