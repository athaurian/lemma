---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q014"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

A region $R$ is shown in Figure 9. Set up an integral for the volume of the solid obtained when $R$ is revolved about each of the following lines. Use the indicated method.

(a) The $y$-axis (washers)

(b) The $x$-axis (shells)

(c) The line $y = 3$ (shells)

## Hint

Read the region from Figure 9: it lies between $x = g(y)$ on the left and $x = f(y)$ on the right for $c \le y \le d$. Horizontal slices give washers about the $y$-axis and shells about horizontal lines.

## Solution

From Figure 9, $R$ is the set of points with $c \le y \le d$ and $g(y) \le x \le f(y)$, where $f(y) \ge g(y) \ge 0$. A horizontal slice at height $y$ has length $f(y) - g(y)$.

(a) About the $y$-axis, the slice generates a washer with outer radius $f(y)$ and inner radius $g(y)$:
$$V = \pi\int_{c}^{d}\left[f(y)^2 - g(y)^2\right]dy.$$

(b) About the $x$-axis, the slice generates a shell with radius $y$ and length $f(y) - g(y)$:
$$V = 2\pi\int_{c}^{d} y\left[f(y) - g(y)\right]dy.$$

(c) About the line $y = 3$, which lies above $R$ as shown, the shell radius is $3 - y$:
$$V = 2\pi\int_{c}^{d}(3 - y)\left[f(y) - g(y)\right]dy.$$
