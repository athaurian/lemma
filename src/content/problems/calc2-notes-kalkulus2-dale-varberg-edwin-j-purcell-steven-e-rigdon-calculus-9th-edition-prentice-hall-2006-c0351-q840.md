---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q840
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q840.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

An airplane is flying horizontally at an altitude of 500 feet with a speed of 300 feet per second directly away from a searchlight on the ground. The searchlight is kept directed at the plane. At what rate is the angle between the light beam and the ground changing when this angle is $30^{\circ}$?

## Hint

If $x$ is the ground distance and $\theta$ the elevation angle, $\tan\theta = 500/x$. Differentiate with $dx/dt = 300$.

## Solution

Let $x$ be the horizontal ground distance from the searchlight and $\theta$ the angle the beam makes with the ground. Then
$$\tan\theta = \frac{500}{x}.$$
Differentiating with respect to $t$:
$$\sec^{2}\theta\,\frac{d\theta}{dt} = -\frac{500}{x^{2}}\,\frac{dx}{dt}.$$
When $\theta = 30^{\circ}$, $x = 500/\tan 30^{\circ} = 500\sqrt{3}$ ft, $\sec^{2}30^{\circ} = \frac{4}{3}$, and $dx/dt = 300$ ft/s. Hence
$$\frac{d\theta}{dt} = -\frac{500\cdot300}{(500\sqrt{3})^{2}}\cdot\frac{3}{4} = -\frac{150000}{750000}\cdot\frac{3}{4} = -0.15\ \text{rad/s}.$$
The angle decreases at $0.15$ rad/s (about $8.6^{\circ}$ per second).
