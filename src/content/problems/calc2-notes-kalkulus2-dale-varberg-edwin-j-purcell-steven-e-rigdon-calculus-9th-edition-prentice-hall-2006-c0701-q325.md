---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q325"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "14.2 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q325.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-24, find the work done by the force field $\mathbf{F}$ in moving a particle along the curve $C$.

$$\mathbf{F}(x,y,z) = y\mathbf{i} + z\mathbf{j} + x\mathbf{k}; \quad C \text{ is the curve } x = t,\ y = t^2,\ z = t^3,\ 0 \le t \le 2.$$

## Hint

Substitute $dx = dt$, $dy = 2t\,dt$, $dz = 3t^2dt$.

## Solution

With $x = t$, $y = t^2$, $z = t^3$, $dx = dt$, $dy = 2t\,dt$, $dz = 3t^2dt$,
$$W = \int_0^2\left[t^2 + t^3\cdot 2t + t\cdot 3t^2\right]dt = \int_0^2 (t^2 + 2t^4 + 3t^3)\,dt = \left[\frac{t^3}{3} + \frac{2t^5}{5} + \frac{3t^4}{4}\right]_0^2 = \frac{412}{15}.$$
