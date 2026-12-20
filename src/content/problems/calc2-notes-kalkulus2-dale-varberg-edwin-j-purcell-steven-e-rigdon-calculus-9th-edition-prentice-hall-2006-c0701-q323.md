---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "14.2 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q323.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-24, find the work done by the force field $\mathbf{F}$ in moving a particle along the curve $C$.

$$\mathbf{F}(x,y,z) = (2x-y)\mathbf{i} + 2z\mathbf{j} + (y-z)\mathbf{k}; \quad C \text{ is the line segment from } (0,0,0) \text{ to } (1,1,1).$$

## Hint

Take $x = y = z = t$, $0 \le t \le 1$, so $dx = dy = dz = dt$.

## Solution

Take $x = t$, $y = t$, $z = t$ for $0 \le t \le 1$. Then $dx = dy = dz = dt$ and
$$W = \int_0^1\left[(2t-t) + 2t + (t-t)\right]dt = \int_0^1 3t\,dt = \frac{3}{2}.$$
