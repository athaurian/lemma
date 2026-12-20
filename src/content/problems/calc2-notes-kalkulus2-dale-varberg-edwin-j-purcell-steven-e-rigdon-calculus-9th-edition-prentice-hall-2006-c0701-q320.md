---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "14.2 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q320.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-24, find the work done by the force field $\mathbf{F}$ in moving a particle along the curve $C$.

$$\mathbf{F}(x,y) = (x^3-y^3)\mathbf{i} + xy^2\mathbf{j}; \quad C \text{ is the curve } x = t^2,\ y = t^3,\ -1 \le t \le 0.$$

## Hint

Work is $\int_C \mathbf{F}\cdot d\mathbf{r} = \int (M\,dx + N\,dy)$, with $dx = 2t\,dt$ and $dy = 3t^2dt$.

## Solution

With $x = t^2$, $y = t^3$, $dx = 2t\,dt$, $dy = 3t^2dt$,
$$M = t^6 - t^9, \qquad N = t^2\cdot t^6 = t^8.$$
So
$$W = \int_{-1}^{0}\left[(t^6-t^9)2t + t^8\cdot 3t^2\right]dt = \int_{-1}^{0}(2t^7 + t^{10})\,dt = \left[\frac{t^8}{4} + \frac{t^{11}}{11}\right]_{-1}^{0} = -\frac{7}{44}.$$
