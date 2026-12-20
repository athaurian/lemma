---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q106"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

Verify the expressions for $\Delta M_y$, $\Delta M_x$, $M_y$, and $M_x$ in the box in Figure 10.

## Hint

Slice the lamina into thin vertical strips, find the mass and the centroid of one strip, and add up the strips as a Riemann sum.

## Solution

Let the lamina lie between $y = g(x)$ and $y = f(x)$ with $g(x) \le f(x)$ on $[a, b]$ and have constant density $\delta$. Take a vertical strip at position $x$ with width $\Delta x$. Its height is $f(x) - g(x)$, so its mass is

$$\Delta m = \delta\,[f(x) - g(x)]\,\Delta x.$$

Every bit of this strip is at distance $x$ from the $y$-axis (up to terms of order $\Delta x$), so the moment of the strip about the $y$-axis is

$$\Delta M_y = x\,\Delta m = x\,\delta\,[f(x) - g(x)]\,\Delta x.$$

The strip is a thin rectangle whose centroid has height $\frac{f(x) + g(x)}{2}$, so its moment about the $x$-axis is

$$\Delta M_x = \frac{f(x) + g(x)}{2}\,\Delta m = \frac{\delta}{2}\,[f(x) + g(x)][f(x) - g(x)]\,\Delta x = \frac{\delta}{2}\left[(f(x))^2 - (g(x))^2\right]\Delta x.$$

Adding over all strips and taking the limit $\Delta x \to 0$ gives the integral expressions

$$M_y = \delta\int_a^b x\,[f(x) - g(x)]\,dx, \qquad M_x = \frac{\delta}{2}\int_a^b \left[(f(x))^2 - (g(x))^2\right]dx,$$

which are exactly the formulas $M_y$ and $M_x$ in the box. The two finite-sum formulas $\Delta M_y$ and $\Delta M_x$ above are the entries of the box, so all four expressions are verified.
