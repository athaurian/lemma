---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q182"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 18
question_label: "15.1 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q182.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 787)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, solve each differential equation.

Show that the solution of
$$\frac{d^2y}{dx^2} - 2b\frac{dy}{dx} - c^2y = 0$$
can be written as
$$y = e^{bx}\left(D_1\cosh\sqrt{b^2 + c^2}\,x + D_2\sinh\sqrt{b^2 + c^2}\,x\right)$$

## Hint

The auxiliary roots are $b \pm \sqrt{b^2 + c^2}$ and $e^{\pm\sqrt{b^2+c^2}x}$ are combinations of $\cosh$ and $\sinh$.

## Solution

The auxiliary equation $r^2 - 2br - c^2 = 0$ has roots $r = b \pm \sqrt{b^2 + c^2}$, so
$$y = e^{bx}\left(C_1e^{\sqrt{b^2+c^2}\,x} + C_2e^{-\sqrt{b^2+c^2}\,x}\right).$$
Writing the exponential combination in terms of hyperbolic functions gives
$$y = e^{bx}\left(D_1\cosh\sqrt{b^2 + c^2},x + D_2\sinh\sqrt{b^2 + c^2},x\right),$$
with $D_1 = C_1 + C_2$ and $D_2 = C_1 - C_2$.
