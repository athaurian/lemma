---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q281"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 1
question_label: "5.1 Exercise 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q281.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded above by $y = x^2 + 1$, below by the $x$-axis, and between $x = -1$ and $x = 2$.

## Hint

Slice vertically. Each slice is a rectangle of height $x^2+1$ and width $dx$, and no part of the region lies below the $x$-axis on $[-1,2]$.

## Solution

A vertical slice at $x$ has height $x^2+1$, so the area is
$$A = \int_{-1}^{2} (x^2+1)\,dx = \left[\frac{x^3}{3}+x\right]_{-1}^{2} = \left(\frac83+2\right)-\left(-\frac13-1\right) = \frac{14}{3}+\frac{4}{3} = \boxed{6}.$$
