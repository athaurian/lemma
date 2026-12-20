---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q315"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 14
question_label: "14.2 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q315.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C xz\,dx + (y+z)\,dy + x\,dz; \quad C \text{ is the curve } x = e^t,\ y = e^{-t},\ z = e^{2t},\ 0 \le t \le 1.$$

## Hint

Substitute $dx = e^t\,dt$, $dy = -e^{-t}\,dt$, $dz = 2e^{2t}\,dt$ and collect powers of $e^t$.

## Solution

With $x = e^t$, $y = e^{-t}$, $z = e^{2t}$, we have $dx = e^t dt$, $dy = -e^{-t}dt$, $dz = 2e^{2t}dt$. Then
$$xz\,dx = e^t\cdot e^{2t}\cdot e^t\,dt = e^{4t}dt,$$
$$(y+z)\,dy = (e^{-t}+e^{2t})(-e^{-t})\,dt = -(e^{-2t}+e^{t})dt,$$
$$x\,dz = e^t\cdot 2e^{2t}dt = 2e^{3t}dt.$$
So the integral is
$$\left[\frac{e^{4t}}{4} + \frac{e^{-2t}}{2} - e^t + \frac{2e^{3t}}{3}\right]_0^1 = \frac{e^4}{4} + \frac{e^{-2}}{2} - e + \frac{2e^3}{3} - \frac{5}{12}.$$
