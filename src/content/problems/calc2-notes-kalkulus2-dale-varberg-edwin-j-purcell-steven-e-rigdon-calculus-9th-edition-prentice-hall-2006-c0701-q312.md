---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q312"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "14.2 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q312.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (x+2y)\,dx + (x-2y)\,dy; \quad C \text{ is the line segment from } (1,1) \text{ to } (3,-1).$$

## Hint

Take $x = 1+2t$, $y = 1-2t$, $0 \le t \le 1$.

## Solution

Take $x = 1+2t$, $y = 1-2t$ for $0 \le t \le 1$, so $dx = 2\,dt$ and $dy = -2\,dt$. Then
$$x+2y = 3-2t, \qquad x-2y = -1+6t,$$
and
$$\int_C (x+2y)\,dx + (x-2y)\,dy = \int_0^1 \left[2(3-2t) - 2(-1+6t)\right]dt = \int_0^1 (8-16t)\,dt = 8 - 8 = 0.$$
