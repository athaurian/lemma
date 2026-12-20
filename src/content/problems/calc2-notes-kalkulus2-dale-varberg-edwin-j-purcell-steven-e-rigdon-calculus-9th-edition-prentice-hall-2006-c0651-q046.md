---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q046"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 46
question_label: "12.6 Exercise 10"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q046.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, find $\partial w/\partial t$ by using the Chain Rule. Express your final answer in terms of $s$ and $t$.

10. $w=\ln(x+y)-\ln(x-y)$; $x=te^{s}$, $y=e^{st}$

## Hint

Differentiate the logarithms first: $\partial w/\partial t=\left(\frac{1}{x+y}-\frac{1}{x-y}\right)x_{t}+\left(\frac{1}{x+y}+\frac{1}{x-y}\right)y_{t}$.

## Solution

By the Chain Rule,
$$\frac{\partial w}{\partial t}=\left(\frac{1}{x+y}-\frac{1}{x-y}\right)e^{s}+\left(\frac{1}{x+y}+\frac{1}{x-y}\right)s e^{st}.$$
Now
$$\frac{1}{x+y}-\frac{1}{x-y}=\frac{-2y}{x^{2}-y^{2}},\qquad \frac{1}{x+y}+\frac{1}{x-y}=\frac{2x}{x^{2}-y^{2}}.$$
Hence, with $x=te^{s}$ and $y=e^{st}$,
$$\frac{\partial w}{\partial t}=\frac{-2ye^{s}+2xse^{st}}{x^{2}-y^{2}}=\frac{-2e^{st}e^{s}+2te^{s}s e^{st}}{t^{2}e^{2s}-e^{2st}}=\frac{2e^{s+st}(ts-1)}{t^{2}e^{2s}-e^{2st}}.$$