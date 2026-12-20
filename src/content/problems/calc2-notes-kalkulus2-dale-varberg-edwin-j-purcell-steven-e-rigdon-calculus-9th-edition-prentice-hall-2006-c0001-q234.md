---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q234"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 73
question_label: "73"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q234.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 33)"
rubric_files: []
references:
  - kind: problem
    label: "Problem 72"
    id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q233
has_diagram: false
---

## Problem

73. Find the equations of the two tangent lines to the circle $x^2+y^2=36$ that go through $(12,0)$. Hint: See Problem 72.

## Hint

Write the line through $(12,0)$ with slope $m$, and require its distance from the origin to be $6$.

## Solution

A nonvertical tangent line through $(12,0)$ has the form $y=m(x-12)$, that is $mx-y-12m=0$. Its distance from the center $(0,0)$ must equal the radius $6$:

$$\frac{|{-12m}|}{\sqrt{m^2+1}}=6 \Rightarrow 144m^2=36(m^2+1) \Rightarrow 108m^2=36 \Rightarrow m=\pm\frac{1}{\sqrt{3}}=\pm\frac{\sqrt{3}}{3}$$

So the two tangent lines are

$$y=\frac{\sqrt{3}}{3}(x-12) \qquad\text{and}\qquad y=-\frac{\sqrt{3}}{3}(x-12)$$
