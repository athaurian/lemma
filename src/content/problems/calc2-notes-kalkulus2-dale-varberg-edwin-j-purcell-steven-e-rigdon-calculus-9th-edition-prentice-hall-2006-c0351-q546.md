---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q546
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 92
question_label: '92'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q546.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

92. A man on a dock is pulling in a rope attached to a rowboat at a rate of 5 feet per second. If the man's hands are 8 feet higher than the point where the rope is attached to the boat, how fast is the angle of depression of the rope changing when there are still 17 feet of rope out?

## Hint

If $r$ is the length of rope, $\sin\theta = 8/r$ for the angle of depression $\theta$. Differentiate implicitly with $\frac{dr}{dt} = -5$.

## Solution

Let $r$ be the length of the rope and $\theta$ the angle of depression. The hands are $8$ ft above the attachment point, so
$$\sin\theta = \frac{8}{r}.$$
Differentiating with respect to $t$,
$$\cos\theta\cdot\frac{d\theta}{dt} = -\frac{8}{r^2}\cdot\frac{dr}{dt}.$$
With $r = 17$, $\cos\theta = \sqrt{1-\left(\frac{8}{17}\right)^2} = \sqrt{\frac{225}{289}} = \frac{15}{17}$, and $\frac{dr}{dt} = -5$ ft/s. Hence
$$\frac{d\theta}{dt} = \frac{-8}{r^2\cos\theta}\cdot\frac{dr}{dt} = \frac{-8}{289\cdot\frac{15}{17}}(-5) = \frac{40}{289}\cdot\frac{17}{15} = \frac{8}{51} \text{ rad/s} \approx 0.157 \text{ rad/s}.$$
The angle of depression is decreasing in magnitude at about $0.157$ rad/s, equivalently the angle is changing at $-\frac{8}{51}$ rad/s.
