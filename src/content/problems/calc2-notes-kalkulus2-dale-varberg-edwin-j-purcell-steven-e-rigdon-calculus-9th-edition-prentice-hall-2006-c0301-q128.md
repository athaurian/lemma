---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

The region of Figure 20 is revolved about the line $y = K$, generating a solid.

(a) Use cylindrical shells to write a formula for the volume in terms of $w(y)$.

(b) Show that Pappus's formula, when simplified, gives the same result.

## Hint

Slice horizontally. At height $y$ the region has horizontal extent $w(y)$, and the shell of radius $K - y$ has length $w(y)$.

## Solution

**(a)** In Figure 20 the region lies between $y = c$ and $y = d$ and its horizontal extent at height $y$ is $w(y)$. The axis of revolution is the horizontal line $y = K$, which lies above the region ($K \ge d$).

A thin horizontal strip at height $y$, of thickness $dy$ and length $w(y)$, is at distance $K - y$ from the axis. When revolved it generates a cylindrical shell of radius $K - y$, length $w(y)$, and thickness $dy$, so

$$dV = 2\pi(K - y)\,w(y)\,dy,$$

and therefore

$$V = 2\pi\int_c^d (K - y)\,w(y)\,dy.$$

**(b)** The area and the $y$-coordinate of the centroid are

$$A = \int_c^d w(y)\,dy, \qquad \bar{y} = \frac{1}{A}\int_c^d y\,w(y)\,dy.$$

Pappus's Theorem for revolution about $y = K$ gives

$$V = 2\pi(K - \bar{y})A.$$

Simplify:

$$2\pi(K - \bar{y})A = 2\pi K\int_c^d w(y)\,dy - 2\pi\int_c^d y\,w(y)\,dy = 2\pi\int_c^d (K - y)\,w(y)\,dy,$$

which is exactly the shell formula from part (a).
