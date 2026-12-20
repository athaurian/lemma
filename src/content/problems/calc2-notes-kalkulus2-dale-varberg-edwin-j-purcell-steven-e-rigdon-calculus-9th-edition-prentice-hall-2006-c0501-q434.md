---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q434"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 44
question_label: "10.4 Exercise 44"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q434.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

44. $x = \tanh t$, $y = \ln(\cosh^2 t)$; $-3 \le t \le 3$

## Hint

Use $x' = \operatorname{sech}^2 t$ and $y' = 2\tanh t$, then $\operatorname{sech}^2 t = 1 - \tanh^2 t$ to recognize a perfect square.

## Solution

Here
$$x' = \operatorname{sech}^2 t, \qquad y' = \frac{2\sinh t\cosh t}{\cosh^2 t} = 2\tanh t,$$
so
$$x'^2 + y'^2 = \operatorname{sech}^4 t + 4\tanh^2 t.$$
Since $\tanh^2 t = 1 - \operatorname{sech}^2 t$,
$$\operatorname{sech}^4 t + 4\tanh^2 t = \operatorname{sech}^4 t - 4\operatorname{sech}^2 t + 4 = \left(2 - \operatorname{sech}^2 t\right)^2.$$
The speed is $2 - \operatorname{sech}^2 t$, positive because $\operatorname{sech}^2 t \le 1$. Hence
$$L = \int_{-3}^{3}\left(2 - \operatorname{sech}^2 t\right)dt = \left[2t - \tanh t\right]_{-3}^{3} = 12 - 2\tanh 3.$$
