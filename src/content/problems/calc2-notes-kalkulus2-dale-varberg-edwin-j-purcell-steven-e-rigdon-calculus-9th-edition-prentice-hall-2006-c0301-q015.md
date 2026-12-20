---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q015"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

Sketch the region $R$ bounded by $y = 1/x^3$, $x = 1$, $x = 3$, and $y = 0$. Set up (but do not evaluate) integrals for each of the following.

(a) Area of $R$

(b) Volume of the solid obtained when $R$ is revolved about the $y$-axis

(c) Volume of the solid obtained when $R$ is revolved about $y = -1$

(d) Volume of the solid obtained when $R$ is revolved about $x = 4$

## Hint

The region is the area under $y = x^{-3}$ from $x = 1$ to $x = 3$. Choose washers when the slice is perpendicular to the axis, and shells when the slice is parallel to it.

## Solution

The region is
$$R = \left\{(x, y) : 1 \le x \le 3,\ 0 \le y \le x^{-3}\right\},$$
under a decreasing curve that drops from $y = 1$ at $x = 1$ to $y = 1/27$ at $x = 3$. A vertical slice at $x$ has height $x^{-3}$ and thickness $dx$.

(a) The area is the integral of the height:
$$A = \int_{1}^{3} x^{-3}\,dx.$$

(b) About the $y$-axis, a vertical slice sweeps a shell of radius $x$ and height $x^{-3}$:
$$V = 2\pi\int_{1}^{3} x \cdot x^{-3}\,dx = 2\pi\int_{1}^{3} x^{-2}\,dx.$$

(c) About the line $y = -1$, a vertical slice sweeps a washer whose outer radius is the distance to the top curve, $1 + x^{-3}$, and whose inner radius is the distance to $y = 0$, namely $1$:
$$V = \pi\int_{1}^{3}\left[\left(1 + x^{-3}\right)^2 - 1^2\right]dx = \pi\int_{1}^{3}\left(2x^{-3} + x^{-6}\right)dx.$$

(d) About the line $x = 4$, a vertical slice sweeps a shell of radius $4 - x$ and height $x^{-3}$:
$$V = 2\pi\int_{1}^{3}(4 - x)x^{-3}\,dx.$$
