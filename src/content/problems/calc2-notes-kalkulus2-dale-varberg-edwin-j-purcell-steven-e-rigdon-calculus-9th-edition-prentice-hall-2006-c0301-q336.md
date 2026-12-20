---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q336"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q336.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

A ball is thrown vertically upward with velocity $v_0$. Find the maximum height $H$ of the ball as a function of $v_0$. Then find the velocity $v_0$ required to achieve a height of $H$.

## Hint

Use conservation of energy, $\frac{1}{2}v_0^2 = gH$, or integrate the constant acceleration $-g$.

## Solution

With upward velocity $v$ and gravity $g$, the velocity at height $y$ satisfies
$$v^2 = v_0^2 - 2gy.$$
At the maximum height $H$ the velocity is zero:
$$0 = v_0^2 - 2gH, \qquad H = \frac{v_0^2}{2g}.$$
Solving for $v_0$:
$$v_0^2 = 2gH, \qquad v_0 = \sqrt{2gH}.$$
The two formulas are inverse to each other on $v_0 \ge 0$ and $H \ge 0$. In feet per second, with $g = 32$, $H = \frac{v_0^2}{64}$ and $v_0 = 8\sqrt{H}$.

$$\boxed{H(v_0) = \frac{v_0^2}{2g}, \qquad v_0(H) = \sqrt{2gH}}$$
