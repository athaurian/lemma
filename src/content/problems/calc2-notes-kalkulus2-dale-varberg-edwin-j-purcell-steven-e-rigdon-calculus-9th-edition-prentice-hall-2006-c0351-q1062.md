---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1062
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 62
question_label: '62'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1062.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

62. Refer to Problem 58. Derive a formula for $\operatorname{gd}^{-1}(x)$. Draw its graph and also that of $\operatorname{gd}(x)$ using the same axes and thereby confirm your formula.

## Hint

Set $x = \tan^{-1}(\sinh y)$ and solve for $y$: $\tan x = \sinh y$.

## Solution

If $x = \operatorname{gd}(y) = \tan^{-1}(\sinh y)$, then $\tan x = \sinh y$ and
$$y = \sinh^{-1}(\tan x) = \ln(\tan x + \sec x).$$
Thus
$$\operatorname{gd}^{-1}(x) = \ln(\sec x + \tan x), \qquad -\frac{\pi}{2} < x < \frac{\pi}{2}.$$
Plotting $\operatorname{gd}$ and $\operatorname{gd}^{-1}$ on the same axes shows them as mirror images across $y = x$, which confirms the formula (indeed $\operatorname{gd}^{-1}(x) = \int_0^x \sec u\,du$).
