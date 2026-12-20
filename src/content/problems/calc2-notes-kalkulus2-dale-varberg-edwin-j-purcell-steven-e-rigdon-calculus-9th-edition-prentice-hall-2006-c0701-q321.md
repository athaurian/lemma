---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "14.2 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q321.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-24, find the work done by the force field $\mathbf{F}$ in moving a particle along the curve $C$.

$$\mathbf{F}(x,y) = e^x\mathbf{i} - e^{-y}\mathbf{j}; \quad C \text{ is the curve } x = 3\ln t,\ y = \ln 2t,\ 1 \le t \le 5.$$

## Hint

$dx = \frac{3}{t}dt$ and $dy = \frac{1}{t}dt$, and $e^x = t^3$, $e^{-y} = \frac{1}{2t}$.

## Solution

On $C$, $e^x = e^{3\ln t} = t^3$ and $e^{-y} = e^{-\ln 2t} = \dfrac{1}{2t}$. Also $dx = \dfrac{3}{t}dt$ and $dy = \dfrac{1}{t}dt$. Hence
$$W = \int_1^5 \left(t^3\cdot\frac{3}{t} - \frac{1}{2t}\cdot\frac{1}{t}\right)dt = \int_1^5 \left(3t^2 - \frac{1}{2t^2}\right)dt = \left[t^3 + \frac{1}{2t}\right]_1^5.$$
Thus $W = (125 + \tfrac{1}{10}) - (1 + \tfrac{1}{2}) = \dfrac{618}{5}$.
