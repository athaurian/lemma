---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q013"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 13
question_label: "13"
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

Consider the region $R$ (Figure 8). Set up an integral for the volume of the solid obtained when $R$ is revolved about the given line using the indicated method.

(a) The $x$-axis (washers)

(b) The $y$-axis (shells)

(c) The line $x = a$ (shells)

(d) The line $x = b$ (shells)

## Hint

Read the region from Figure 8: it lies between $y = f(x)$ above and $y = g(x)$ below for $a \le x \le b$. Washers are stacked along the axis of revolution, while shells run parallel to it with radius equal to the distance from the slice to the axis.

## Solution

From Figure 8, $R$ is the set of points with $a \le x \le b$ and $g(x) \le y \le f(x)$, where $f(x) \ge g(x) \ge 0$. A vertical slice at $x$ has height $f(x) - g(x)$.

(a) About the $x$-axis, the slice generates a washer with outer radius $f(x)$ and inner radius $g(x)$:
$$V = \pi\int_{a}^{b}\left[f(x)^2 - g(x)^2\right]dx.$$

(b) About the $y$-axis, the slice generates a shell with radius $x$ and height $f(x) - g(x)$:
$$V = 2\pi\int_{a}^{b} x\left[f(x) - g(x)\right]dx.$$

(c) About the line $x = a$, the shell radius is $x - a$:
$$V = 2\pi\int_{a}^{b}(x - a)\left[f(x) - g(x)\right]dx.$$

(d) About the line $x = b$, the shell radius is $b - x$:
$$V = 2\pi\int_{a}^{b}(b - x)\left[f(x) - g(x)\right]dx.$$
