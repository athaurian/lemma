---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 19
question_label: "15.1 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q183.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 787)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, solve each differential equation.

Solve $y^{(4)} + 2y^{(3)} + 3y'' + 2y' + y = 0$. Hint: First show that the auxiliary equation is $(r^2 + r + 1)^2 = 0$.

## Hint

Expand $(r^2+r+1)^2$ and compare. The roots $-\frac{1}{2} \pm \frac{\sqrt{3}}{2}i$ are double.

## Solution

Expanding, $(r^2 + r + 1)^2 = r^4 + 2r^3 + 3r^2 + 2r + 1$, so the auxiliary equation is $(r^2 + r + 1)^2 = 0$. Its roots are $-\frac{1}{2} \pm \frac{\sqrt{3}}{2}i$, each double. Hence
$$y = e^{-x/2}\left[(C_1 + C_2x)\cos\frac{\sqrt{3}x}{2} + (C_3 + C_4x)\sin\frac{\sqrt{3}x}{2}\right].$$
