---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q027
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q027.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 27-32, find $dy/dx$. Note: You must distinguish among problems of the type $a^x$, $x^a$, and $x^x$ as in Examples 5-7.

27. $y = 10^{(x^3)} + (x^2)^{10}$

## Hint

Treat each term by its own type: $10^{(x^3)}$ is an exponential $a^u$, and $(x^2)^{10}$ is a power $x^{20}$.

## Solution

For the first term, $a^u$ with $u = x^3$ and $u' = 3x^2$:

$$D_x 10^{(x^3)} = 10^{(x^3)}\ln 10 \cdot 3x^2.$$

For the second term, $(x^2)^{10} = x^{20}$, so $D_x(x^2)^{10} = 20x^{19}$.

$$\frac{dy}{dx} = 3x^2\,10^{(x^3)}\ln 10 + 20x^{19}.$$
