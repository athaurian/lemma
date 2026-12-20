---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 13
question_label: "14.2 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q314.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (x+y+z)\,dx + x\,dy - yz\,dz; \quad C \text{ is the line segment from } (1,2,1) \text{ to } (2,1,0).$$

## Hint

Parametrize the segment as $(x,y,z) = (1,2,1) + t(1,-1,-1)$.

## Solution

Take $x = 1+t$, $y = 2-t$, $z = 1-t$ for $0 \le t \le 1$, so $dx = dt$, $dy = -dt$, $dz = -dt$. Then $x+y+z = 4-t$ and
$$\int_C (x+y+z)\,dx + x\,dy - yz\,dz = \int_0^1 \left[(4-t) - (1+t) + (2-t)(1-t)\right]dt.$$
The integrand is $3-2t + 2 - 3t + t^2 = t^2 - 5t + 5$. Hence
$$\int_0^1 (t^2-5t+5)\,dt = \frac{1}{3} - \frac{5}{2} + 5 = \frac{17}{6}.$$
