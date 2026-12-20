---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q543
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 89
question_label: '89'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q543.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

89. The structural steel work of a new office building is finished. Across the street, 60 feet from the ground floor of the freight elevator shaft in the building, a spectator is standing and watching the freight elevator ascend at a constant rate of 15 feet per second. How fast is the angle of elevation of the spectator's line of sight to the elevator increasing 6 seconds after his line of sight passes the horizontal?

## Hint

With horizontal distance $60$ and elevator height $y = 15t$, differentiate $\theta = \tan^{-1}(y/60)$ with respect to $t$.

## Solution

Let $y$ be the height of the elevator above the spectator's horizontal line of sight and $\theta$ the angle of elevation. Then
$$\tan\theta = \frac{y}{60}, \qquad \theta = \tan^{-1}\left(\frac{y}{60}\right).$$
Differentiating with respect to $t$,
$$\frac{d\theta}{dt} = \frac{1}{1+\frac{y^2}{3600}}\cdot\frac{1}{60}\cdot\frac{dy}{dt} = \frac{60}{3600+y^2}\cdot\frac{dy}{dt}.$$
After $6$ seconds, $y = 15\cdot 6 = 90$ ft and $\frac{dy}{dt} = 15$ ft/s. Hence
$$\frac{d\theta}{dt} = \frac{60}{3600+8100}\cdot 15 = \frac{900}{11700} = \frac{1}{13} \text{ rad/s} \approx 0.077 \text{ rad/s}.$$
