---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1009
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1009.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 387 / book p. 378)
has_diagram: false
---
## Problem

In Problems 1-12, verify that the given equations are identities.

9. $\tanh(x + y) = \dfrac{\tanh x + \tanh y}{1 + \tanh x \tanh y}$

## Hint

Write $\tanh(x+y) = \sinh(x+y)/\cosh(x+y)$ and divide numerator and denominator by $\cosh x \cosh y$.

## Solution

By Problems 5 and 7,
$$\tanh(x + y) = \frac{\sinh x \cosh y + \cosh x \sinh y}{\cosh x \cosh y + \sinh x \sinh y}.$$
Dividing numerator and denominator by $\cosh x \cosh y$ gives
$$\frac{\tanh x + \tanh y}{1 + \tanh x \tanh y}.$$
