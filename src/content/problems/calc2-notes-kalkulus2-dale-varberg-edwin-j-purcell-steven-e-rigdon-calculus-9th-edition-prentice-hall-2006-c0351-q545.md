---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q545
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 91
question_label: '91'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q545.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

91. A revolving beacon light is located on an island and is 2 miles away from the nearest point $P$ of the straight shoreline of the mainland. The beacon throws a spot of light that moves along the shoreline as the beacon revolves. If the speed of the spot of light on the shoreline is $5\pi$ miles per minute when the spot is 1 mile from $P$, how fast is the beacon revolving?

## Hint

With the spot at distance $s$ from $P$, $\tan\varphi = s/2$ where $\varphi$ is the beacon angle measured from the perpendicular. Differentiate and substitute $s = 1$, $ds/dt = 5\pi$.

## Solution

Let $s$ be the distance of the spot from $P$ along the shoreline and $\varphi$ the angle of the beacon measured from the perpendicular to the shoreline. Since the beacon is $2$ miles from the shore,
$$\tan\varphi = \frac{s}{2}, \qquad \varphi = \tan^{-1}\left(\frac{s}{2}\right).$$
Differentiating,
$$\frac{d\varphi}{dt} = \frac{1}{1+\frac{s^2}{4}}\cdot\frac{1}{2}\cdot\frac{ds}{dt} = \frac{2}{4+s^2}\cdot\frac{ds}{dt}.$$
When $s = 1$ mile, $\frac{ds}{dt} = 5\pi$ mi/min, so
$$\frac{d\varphi}{dt} = \frac{2}{5}\cdot 5\pi = 2\pi \text{ rad/min}.$$
The beacon makes one revolution per minute.
