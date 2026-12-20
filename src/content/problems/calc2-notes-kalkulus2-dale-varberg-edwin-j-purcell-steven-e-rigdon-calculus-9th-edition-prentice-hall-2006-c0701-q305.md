---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q305"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "14.2 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q305.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C xe^y\,ds; \quad C \text{ is the line segment from } (-1,2) \text{ to } (1,1).$$

## Hint

Parametrize the segment as $x = -1+2t$, $y = 2-t$, $0 \le t \le 1$.

## Solution

Take $x = -1+2t$, $y = 2-t$ for $0 \le t \le 1$. Then $dx = 2\,dt$, $dy = -dt$, and $ds = \sqrt{5}\,dt$. So
$$\int_C xe^y\,ds = \sqrt{5}\int_0^1 (2t-1)e^{2-t}\,dt.$$
Since
$$\int (2t-1)e^{2-t}\,dt = e^2\left(-(2t-1)e^{-t} - 2e^{-t}\right) = -e^{2-t}(2t+1),$$
evaluating from $0$ to $1$ gives $\sqrt{5}\left[-3e - (-e^2)\right] = \sqrt{5}(e^2 - 3e)$.
