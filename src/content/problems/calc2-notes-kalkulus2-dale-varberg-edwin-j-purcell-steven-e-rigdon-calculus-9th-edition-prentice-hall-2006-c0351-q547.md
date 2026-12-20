---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q547
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 93
question_label: '93'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q547.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

93. A visitor from outer space is approaching the earth (radius = 6376 kilometers) at 2 kilometers per second. How fast is the angle $\theta$ subtended by the earth at her eye increasing when she is 3000 kilometers from the surface?

## Hint

If $d$ is the distance from the visitor to the center of the earth, the half-angle satisfies $\sin\left(\frac{\theta}{2}\right) = \frac{R}{d}$, so $\theta = 2\sin^{-1}\left(\frac{R}{d}\right)$. Differentiate with $\frac{dd}{dt} = -2$.

## Solution

Let $R = 6376$ km be the earth's radius and $d$ the distance from the visitor's eye to the earth's center. The angle subtended by the earth is twice the half-angle, so
$$\sin\left(\frac{\theta}{2}\right) = \frac{R}{d}, \qquad \theta = 2\sin^{-1}\left(\frac{R}{d}\right).$$
Differentiating with respect to $t$,
$$\frac{d\theta}{dt} = 2\cdot\frac{1}{\sqrt{1-\frac{R^2}{d^2}}}\left(-\frac{R}{d^2}\right)\frac{dd}{dt}.$$
At the given moment $d = 6376+3000 = 9376$ km and $\frac{dd}{dt} = -2$ km/s, so
$$\frac{d\theta}{dt} = \frac{4R}{d^2\sqrt{1-\frac{R^2}{d^2}}} = \frac{4(6376)}{9376^2\sqrt{1-\left(\frac{6376}{9376}\right)^2}} \approx 3.96\times 10^{-4} \text{ rad/s}.$$
