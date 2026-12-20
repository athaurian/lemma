---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q194"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 28
question_label: "4.6 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q194.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 270)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Parabolic Rule to approximate the amount of water required to fill a pool shaped like Figure 7 to a depth of 6 feet. All dimensions are in feet.

## Hint

Figure 7 gives the pool's width at 3-foot intervals. The outline closes at the right end, so the last width is 0. Multiply the surface area by the depth 6.

## Solution

Reading Figure 7, the pool's width at 3-foot intervals is
$$23,\ 24,\ 23,\ 21,\ 18,\ 15,\ 12,\ 11,\ 10,\ 8,\ 0 \quad (\text{feet}),$$
where the final $0$ is where the outline closes at the right tip (10 intervals, $h = 3$).

By the Parabolic Rule,
$$A \approx \frac{3}{3}\left[23 + 0 + 4(24 + 21 + 15 + 11 + 8) + 2(23 + 18 + 12 + 10)\right] = 23 + 4(79) + 2(63) = 465.$$
At a depth of 6 feet the water required is
$$V = 465 \times 6 = \boxed{2790 \text{ ft}^3}.$$
