---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q363
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 67
question_label: '67'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q363.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 187 / book p. 178)
has_diagram: false
---

## Problem

The ZEE Company makes zingos, which it markets at a price of $p(x) = 10 - 0.001x$ dollars, where $x$ is the number produced each month. Its total monthly cost is $C(x) = 200 + 4x - 0.01x^{2}$. At peak production, it can make 300 units. What is its maximum monthly profit and what level of production gives this profit?

## Hint

$P(x) = x(10 - 0.001x) - (200 + 4x - 0.01x^{2}) = 0.009x^{2} + 6x - 200$ is increasing on $[0,300]$.

## Solution

$$P(x) = x(10 - 0.001x) - (200 + 4x - 0.01x^{2}) = 0.009x^{2} + 6x - 200.$$

$$P'(x) = 0.018x + 6 > 0 \quad \text{for } x \ge 0,$$

so $P$ is increasing on $[0, 300]$ and the maximum is at $x = 300$:

$$\boxed{P(300) = 0.009(90000) + 1800 - 200 = 2410\ \text{dollars}}$$

at a production level of $\boxed{300\ \text{units}}$.
