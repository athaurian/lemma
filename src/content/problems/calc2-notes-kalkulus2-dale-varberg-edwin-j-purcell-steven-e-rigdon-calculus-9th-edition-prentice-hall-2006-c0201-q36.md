---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q36"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 36
question_label: "3.7 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 206)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

After differentiating and setting the result equal to zero, many practical max-min problems lead to an equation that cannot be solved exactly. For the following problems, use a numerical method to approximate the solution to the problem.

A rectangle has two corners on the $x$-axis and the other two on the curve $y = \cos x$, with $-\pi/2 < x < \pi/2$. What are the dimensions of the rectangle of this type with maximum area? (See Figure 24 of Section 3.4.)

## Hint

By symmetry the corners are $(\pm x, 0)$ and $(\pm x, \cos x)$; maximize $A(x) = 2x\cos x$ and solve $A'(x) = 0$ numerically.

## Solution

By symmetry, the corners are $(\pm x, 0)$ and $(\pm x, \cos x)$ with $0 \le x \le \pi/2$, so the area is
$$A(x) = 2x\cos x.$$
Then
$$A'(x) = 2\cos x - 2x\sin x = 0 \iff \tan x = \frac1x.$$
Solving $\tan x = 1/x$ numerically (e.g. Newton's Method) gives $x \approx 0.86033$. Since
$$A''(x) = -4\sin x - 2x\cos x < 0 \quad \text{on } (0, \pi/2),$$
this is the maximum. The dimensions are
$$\text{width} = 2x \approx \boxed{1.72067}, \qquad \text{height} = \cos x \approx \boxed{0.65218},$$
with maximum area $A \approx 1.12219$.
