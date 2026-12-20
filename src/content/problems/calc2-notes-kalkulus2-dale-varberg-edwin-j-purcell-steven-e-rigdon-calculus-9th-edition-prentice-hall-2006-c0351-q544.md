---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q544
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 90
question_label: '90'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q544.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

90. An airplane is flying at a constant altitude of 2 miles and a constant speed of 600 miles per hour on a straight course that will take it directly over an observer on the ground. How fast is the angle of elevation of the observer's line of sight increasing when the distance from her to the plane is 3 miles? Give your result in radians per minute.

## Hint

With altitude $2$ and horizontal distance $x$, $\theta = \tan^{-1}(2/x)$. Differentiate and use $x^2+4 = 9$ at the given moment.

## Solution

Let $x$ be the horizontal distance from the observer to the point below the plane and $\theta$ the angle of elevation. With altitude $2$ miles,
$$\tan\theta = \frac{2}{x}, \qquad \theta = \tan^{-1}\left(\frac{2}{x}\right).$$
Differentiating,
$$\frac{d\theta}{dt} = \frac{1}{1+\frac{4}{x^2}}\left(-\frac{2}{x^2}\right)\frac{dx}{dt} = -\frac{2}{x^2+4}\cdot\frac{dx}{dt}.$$
The plane approaches the observer, so $\frac{dx}{dt} = -600$ mi/h. When the distance to the plane is $3$ miles, $x^2+4 = 9$. Thus
$$\frac{d\theta}{dt} = \frac{2}{9}\cdot 600 = \frac{400}{3} \text{ rad/h} = \frac{400}{3\cdot 60} = \frac{20}{9} \text{ rad/min} \approx 2.22 \text{ rad/min}.$$
