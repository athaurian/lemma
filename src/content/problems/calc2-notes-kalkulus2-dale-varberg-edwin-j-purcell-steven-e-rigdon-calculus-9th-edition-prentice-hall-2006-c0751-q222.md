---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 4
question_label: "15.3 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 794)"
rubric_files: []
has_diagram: false
---

## Problem

A $10$-pound weight stretches a spring $4$ inches. This weight is removed and replaced with a $20$-pound weight, which is then allowed to reach equilibrium. The weight is next raised $1$ foot and released with an initial velocity of $2$ feet per second downward. What is the equation of motion? Neglect friction.

## Hint

$k = w/s = 10/(1/3) = 30$ lb/ft and $m = 20/32$ slug. Measure $y$ upward from the new equilibrium.

## Solution

The spring constant is $k = 10/(4/12) = 30$ lb/ft, and $m = 20/32 = 5/8$ slug, so $\omega = \sqrt{30/(5/8)} = \sqrt{48} = 4\sqrt{3}$ rad/s.

With $y$ upward from equilibrium, $y(0) = 1$ ft and $y'(0) = -2$ ft/s. Thus $y = A\cos\omega t + B\sin\omega t$ with $A = 1$ and $B = -2/(4\sqrt{3}) = -1/(2\sqrt{3})$, giving
$$y = \cos\left(4\sqrt{3}\,t\right) - \frac{1}{2\sqrt{3}}\sin\left(4\sqrt{3}\,t\right)\text{ ft}.$$
