---
id: "calc1-notes-varberg-calculus-c0329-q91"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 23
question_label: "6.3 Exercise 23"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q91.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the region bounded by $y = x^2$ and $y = x$. Find the volume of the solid that results when $R$ is revolved about:

(a) the $x$-axis;

(b) the $y$-axis;

(c) the line $y = x$.

## Hint

For (c) the axis passes through the region, so use $V = 2\pi\iint\operatorname{dist}\,dA$; the region is symmetric about $y=x$, and $\operatorname{dist}((u,v), y=x) = |v-u|/\sqrt2$.

## Solution

The curves meet at $x = 0, 1$, and on $[0,1]$ we have $x^2 \le y \le x$.

(a) About the $x$-axis: washers with outer $x$ and inner $x^2$:
$$
V = \pi\int_0^1 (x^2 - x^4)\,dx = \pi\left(\frac13 - \frac15\right) = \boxed{\frac{2\pi}{15}}.
$$

(b) About the $y$-axis: shells of radius $x$ and height $x - x^2$:
$$
V = 2\pi\int_0^1 x(x - x^2)\,dx = 2\pi\left(\frac13 - \frac14\right) = \boxed{\frac{\pi}{6}}.
$$

(c) About $y = x$: the axis cuts through the region (which is symmetric about it), so Pappus does not apply directly; instead use shells in the sense $V = 2\pi\iint r\,dA$ with $r$ the distance to the line, $r = \frac{|x - y|}{\sqrt2}$. By symmetry,
$$
V = 2\pi\cdot\frac{1}{\sqrt2}\cdot 2\int_0^1\int_{x^2}^{x}(x - y)\,dy\,dx
= 2\sqrt2\,\pi\int_0^1 \frac{(x - x^2)^2}{2}dx
= \sqrt2\,\pi\left(\frac13 - \frac12 + \frac15\right) = \boxed{\frac{\sqrt2\,\pi}{30}} \approx 0.148.
$$
