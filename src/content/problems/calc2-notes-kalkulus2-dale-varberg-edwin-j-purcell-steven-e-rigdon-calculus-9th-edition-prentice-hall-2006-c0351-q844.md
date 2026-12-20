---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q844
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q844.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

In Problems 43-47, solve each differential equation.

$$\frac{dy}{dx}-\frac{x^{2}-2y}{x} = 0$$

## Hint

Rewrite as $y' + \frac{2}{x}y = x$ and use the integrating factor $x^{2}$.

## Solution

Rewrite:
$$\frac{dy}{dx}+\frac{2}{x}y = x.$$
The integrating factor is $\mu = e^{\int 2/x\,dx} = x^{2}$. Then
$$(x^{2}y)' = x^{3} \Rightarrow x^{2}y = \frac{x^{4}}{4}+C \Rightarrow y = \frac{x^{2}}{4}+\frac{C}{x^{2}}.$$
