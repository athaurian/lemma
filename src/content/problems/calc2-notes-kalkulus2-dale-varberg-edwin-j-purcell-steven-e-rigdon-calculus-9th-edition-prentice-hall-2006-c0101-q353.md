---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q353
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q353.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
has_diagram: false
---

## Problem

Find all points on the graph of $y = 100/x^5$ where the tangent line is perpendicular to the line $y = x$.

## Hint

The line $y = x$ has slope $1$, so the tangent must have slope $-1$.

## Solution

$y' = -500x^{-6} = -\dfrac{500}{x^6}$. The line $y = x$ has slope $1$, so the tangent must have slope $-1$:

$$-\frac{500}{x^6} = -1 \Rightarrow x^6 = 500 \Rightarrow x = \pm 500^{1/6}.$$

Since $y = 100/x^5$ and $100/500^{5/6} = 500^{1/6}/5$, the points are

$$\left(500^{1/6}, \frac{500^{1/6}}{5}\right) \quad \text{and} \quad \left(-500^{1/6}, -\frac{500^{1/6}}{5}\right).$$
