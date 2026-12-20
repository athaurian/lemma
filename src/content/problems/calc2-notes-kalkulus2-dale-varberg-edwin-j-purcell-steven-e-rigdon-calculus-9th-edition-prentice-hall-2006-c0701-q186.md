---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q186"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "13.9 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the transformation $x = u/(u^2 + v^2)$, $y = -v/(u^2 + v^2)$, sketch the $u$-curves and $v$-curves for the grid $\{(u,v): (u = 0,1,2,3 \text{ and } 1 \le v \le 3) \text{ or } (v = 1,2,3 \text{ and } 0 \le u \le 3)\}$.

## Hint

Compute $x/(x^2+y^2)$ and $-y/(x^2+y^2)$ and complete squares.

## Solution

First note that $x^2 + y^2 = \frac{u^2+v^2}{(u^2+v^2)^2} = \frac{1}{u^2+v^2}$, so $\frac{x}{x^2+y^2} = u$ and $\frac{-y}{x^2+y^2} = v$.

**$u$-curves** ($u$ fixed, $u \ne 0$): $\frac{x}{x^2+y^2} = u$, that is, $x^2 + y^2 = \frac{x}{u}$, or

$$\left(x - \frac{1}{2u}\right)^2 + y^2 = \left(\frac{1}{2u}\right)^2.$$

These are circles centered at $(\frac{1}{2u}, 0)$ with radius $\frac{1}{2u}$, all passing through the origin. For $u = 1,2,3$ the radii are $\frac{1}{2}, \frac{1}{4}, \frac{1}{6}$. For $u = 0$ the equation forces $x = 0$, the $y$-axis, and since $y = -v/(u^2+v^2) = -1/v$ for $1 \le v \le 3$, that curve is the segment of the $y$-axis with $-1 \le y \le -\frac{1}{3}$.

**$v$-curves** ($v$ fixed, $v \ne 0$): $-\frac{y}{x^2+y^2} = v$, that is,

$$x^2 + \left(y + \frac{1}{2v}\right)^2 = \left(\frac{1}{2v}\right)^2,$$

circles centered at $(0, -\frac{1}{2v})$ with radius $\frac{1}{2v}$, again all through the origin. For $v = 1,2,3$ the radii are $\frac{1}{2}, \frac{1}{4}, \frac{1}{6}$.

So the grid consists of two families of circles through the origin, with centers on the positive $x$-axis and on the negative $y$-axis respectively.
