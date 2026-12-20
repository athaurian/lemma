---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q024"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 24
question_label: "24"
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

Suppose that we know the formula $S = 4\pi r^2$ for the surface area of a sphere, but do not know the corresponding formula for its volume $V$. Obtain this formula by slicing the solid sphere into thin concentric spherical shells (Figure 10). Hint: The volume $\Delta V$ of a thin spherical shell of outer radius $x$ is $\Delta V \approx 4\pi x^2\,\Delta x$.

## Hint

A thin shell has surface area $4\pi x^2$ and thickness $\Delta x$, so its volume is $4\pi x^2\,\Delta x$ plus a term of order $\Delta x^2$. Add up the shells from radius $0$ to radius $r$.

## Solution

Slice the ball of radius $r$ into concentric spherical shells. The shell with outer radius $x$ and thickness $\Delta x$ has volume
$$\Delta V \approx 4\pi x^2\,\Delta x.$$
This is exact to first order in $\Delta x$, since the exact shell volume is
$$\frac{4\pi}{3}\left[x^3 - (x - \Delta x)^3\right] = 4\pi x^2\,\Delta x - 4\pi x\,\Delta x^2 + \frac{4\pi}{3}\Delta x^3,$$
whose difference from $4\pi x^2\,\Delta x$ is of order $\Delta x^2$.

Adding the shells over $0 \le x \le r$ and passing to the limit,
$$V = \int_{0}^{r} 4\pi x^2\,dx = 4\pi\left[\frac{x^3}{3}\right]_{0}^{r} = \frac{4\pi r^3}{3}.$$

When $\Delta x \to 0$ the order-$\Delta x^2$ errors sum to an error of order $\Delta x$, whose limit is zero, so the result
$$\boxed{V = \frac{4\pi r^3}{3}}$$
is exact.
