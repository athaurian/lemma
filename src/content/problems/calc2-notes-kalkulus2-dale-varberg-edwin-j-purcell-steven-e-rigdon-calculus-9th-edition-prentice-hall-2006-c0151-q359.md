---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q359
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 63
question_label: '63'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q359.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

For the price function given by

$$p(x) = \frac{800}{x + 3} - 3$$

find the number of units $x_{1}$ that makes the total revenue a maximum and state the maximum possible revenue. What is the marginal revenue when the optimum number of units, $x_{1}$, is sold?

## Hint

Maximize $R(x) = \frac{800x}{x + 3} - 3x$ for $x \ge 0$.

## Solution

$$R(x) = x\,p(x) = \frac{800x}{x + 3} - 3x = 800 - \frac{2400}{x + 3} - 3x.$$

$$R'(x) = \frac{2400}{(x + 3)^{2}} - 3 = 0 \implies (x + 3)^{2} = 800 \implies x = 20\sqrt{2} - 3.$$

Since $R''(x) = -\frac{4800}{(x+3)^{3}} < 0$, this is the maximum:

$$\boxed{x_{1} = 20\sqrt{2} - 3 \approx 25.28}.$$

The maximum revenue is

$$R = 800 - \frac{2400}{20\sqrt{2}} - 3(20\sqrt{2} - 3) = 800 - 60\sqrt{2} - 60\sqrt{2} + 9 = \boxed{809 - 120\sqrt{2} \approx 639.3},$$

that is, about $639$ dollars. Since $x_{1}$ is a critical point,

$$\boxed{R'(x_{1}) = 0}.$$
