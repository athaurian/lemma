---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1056
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 56
question_label: '56'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1056.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

56. Show that $A = t/2$, where $A$ denotes the area in Figure 2 of this section. Hint: At some point you will need to use Formula 44 from the back of the book.

## Hint

The area $A$ is the area of the triangle with vertices $(0,0)$, $(\cosh t, 0)$, $(\cosh t, \sinh t)$ minus the area under the hyperbola $y = \sqrt{x^2 - 1}$ from $x = 1$ to $x = \cosh t$.

## Solution

The point on the hyperbola is $(\cosh t, \sinh t)$. The triangle under the segment from the origin has area
$$\frac{1}{2}\cosh t\,\sinh t,$$
and the area under the hyperbola $y = \sqrt{x^2 - 1}$ from $x = 1$ to $x = \cosh t$ is
$$\int_1^{\cosh t}\sqrt{x^2 - 1}\,dx = \left[\frac{x}{2}\sqrt{x^2 - 1} - \frac{1}{2}\ln\left(x + \sqrt{x^2 - 1}\right)\right]_1^{\cosh t} = \frac{\cosh t\,\sinh t}{2} - \frac{t}{2},$$
where we used $\ln(\cosh t + \sinh t) = t$. Therefore
$$A = \frac{\cosh t\,\sinh t}{2} - \left(\frac{\cosh t\,\sinh t}{2} - \frac{t}{2}\right) = \frac{t}{2}.$$
