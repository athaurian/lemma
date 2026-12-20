---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q035"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q035.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-10, sketch the graph of the given parametric equation and find its length.

$x = \sqrt{5}\sin 2t - 2$, $y = \sqrt{5}\cos 2t - \sqrt{3}$; $0 \le t \le \pi/4$

## Hint

The curve lies on a circle, and the speed is constant. Compute $\sqrt{(dx/dt)^2 + (dy/dt)^2}$.

## Solution

Since $(x+2)^2 + (y+\sqrt{3})^2 = 5\sin^2 2t + 5\cos^2 2t = 5$, the graph is the circle of radius $\sqrt{5}$ centered at $(-2,-\sqrt{3})$. For $0 \le t \le \pi/4$ the angle $2t$ runs from $0$ to $\pi/2$, so the curve is the quarter of that circle starting at $(-2, -\sqrt{3}+\sqrt{5})$ and ending at $(-2+\sqrt{5}, -\sqrt{3})$.

Here

$$\frac{dx}{dt} = 2\sqrt{5}\cos 2t, \qquad \frac{dy}{dt} = -2\sqrt{5}\sin 2t,$$

so the speed is $\sqrt{20\cos^2 2t + 20\sin^2 2t} = 2\sqrt{5}$. Hence

$$L = \int_0^{\pi/4} 2\sqrt{5}\,dt = \frac{\pi\sqrt{5}}{2} \approx 3.512.$$

\boxed{\frac{\pi\sqrt{5}}{2} \approx 3.512}
