---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q220"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 43
question_label: "Sample Test 43"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q220.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A metal water trough with equal semicircular ends and open top is to have a capacity of $128\pi$ cubic feet (Figure 1). Determine its radius $r$ and length $h$ if the trough is to require the least material for its construction.

## Hint

The volume is $\frac{\pi r^2}{2}h$ and the material is the two semicircular ends plus the curved side: $\pi r^2 + \pi r h$.

## Solution

The capacity is $V = \frac{\pi r^2}{2}h = 128\pi$, so $r^2h = 256$ and $h = \frac{256}{r^2}$.

The material used is the two semicircular ends plus the curved side (the top is open):
$$M = \pi r^2 + \pi r h = \pi\left(r^2 + \frac{256}{r}\right).$$
$$M'(r) = \pi\left(2r - \frac{256}{r^2}\right) = 0 \Rightarrow r^3 = 128 \Rightarrow r = 2^{7/3} \approx 5.04.$$
Since $M''(r) = \pi\left(2 + \frac{512}{r^3}\right) > 0$, this is the minimum. Then $h = \frac{256}{r^2} = 2^{10/3} \approx 10.08 = 2r$. So
$$\boxed{r = 2^{7/3} \approx 5.04 \text{ ft}, \qquad h = 2^{10/3} \approx 10.08 \text{ ft}}.$$
