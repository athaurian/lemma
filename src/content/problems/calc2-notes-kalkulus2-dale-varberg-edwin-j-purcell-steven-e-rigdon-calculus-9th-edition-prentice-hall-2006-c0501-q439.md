---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q439"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 49
question_label: "10.4 Exercise 49"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q439.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

49. A parametrization of a circle of radius 1 centered at $(1, 0)$ in the $xy$-plane is given by $x = 1 + \cos t$, $y = \sin t$, for $0 \le t \le 2\pi$. Find the surface area when this curve is revolved about the $y$-axis.

## Hint

The speed is $1$. The radius of revolution about the $y$-axis is $x = 1 + \cos t$, which is nonnegative.

## Solution

Here $x' = -\sin t$ and $y' = \cos t$, so
$$ds = \sqrt{\sin^2 t + \cos^2 t}\,dt = dt.$$
The distance from $(x, y)$ to the $y$-axis is $x = 1 + \cos t \ge 0$. Therefore
$$S = \int_0^{2\pi}2\pi(1 + \cos t)\,dt = 2\pi\left[t + \sin t\right]_0^{2\pi} = 4\pi^2.$$
