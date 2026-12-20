---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q303"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 2
question_label: "14.2 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q303.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C xy^{2/5}\,ds; \quad C \text{ is the curve } x = \tfrac{1}{2}t,\ y = t^{5/2},\ 0 \le t \le 1.$$

## Hint

On $C$, $y^{2/5} = (t^{5/2})^{2/5} = t$. Then use $ds = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$.

## Solution

Here $x' = \tfrac{1}{2}$ and $y' = \tfrac{5}{2}t^{3/2}$, so
$$ds = \sqrt{\tfrac{1}{4} + \tfrac{25}{4}t^3}\,dt = \tfrac{1}{2}\sqrt{1+25t^3}\,dt.$$
Also $xy^{2/5} = \tfrac{1}{2}t\cdot t = \tfrac{1}{2}t^2$. Hence
$$\int_C xy^{2/5}\,ds = \frac{1}{4}\int_0^1 t^2\sqrt{1+25t^3}\,dt.$$
With $u = 1+25t^3$, $du = 75t^2dt$,
$$\frac{1}{4}\int_0^1 t^2\sqrt{1+25t^3}\,dt = \frac{1}{4}\cdot\frac{1}{75}\cdot\frac{2}{3}\left[(1+25t^3)^{3/2}\right]_0^1 = \frac{26\sqrt{26}-1}{450}.$$
