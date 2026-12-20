---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q034"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q034.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-10, sketch the graph of the given parametric equation and find its length.

$x = 4\sin t$, $y = 4\cos t - 5$; $0 \le t \le \pi$

## Hint

Recognize $x^2 + (y+5)^2 = 16$, then use the parametric length formula.

## Solution

Since $x^2 + (y+5)^2 = 16\sin^2 t + 16\cos^2 t = 16$, the graph is the circle of radius $4$ centered at $(0,-5)$. As $t$ runs from $0$ to $\pi$ it traces the right half of the circle from $(0,-1)$ through $(4,-5)$ to $(0,-9)$.

Here $\frac{dx}{dt} = 4\cos t$ and $\frac{dy}{dt} = -4\sin t$, so

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = 16\cos^2 t + 16\sin^2 t = 16.$$

Therefore

$$L = \int_0^\pi 4\,dt = 4\pi \approx 12.566.$$

\boxed{4\pi \approx 12.566}
