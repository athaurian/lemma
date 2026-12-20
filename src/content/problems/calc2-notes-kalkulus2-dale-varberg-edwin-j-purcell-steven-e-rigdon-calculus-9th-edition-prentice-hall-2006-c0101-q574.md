---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q574
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 74
question_label: '74'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q574.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
references:
- kind: figure
  label: "Figure 5"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 133
  excerpt: "Figure 5"
has_diagram: false
---

## Problem

Find the approximate time between 12:00 and 1:00 when the distance $s$ between the tips of the hands of the clock of Figure 5 is increasing most rapidly, that is, when the derivative $ds/dt$ is largest.

## Hint

From the Law of Cosines setup of Problem 73, maximize $ds/dt$ over $0 \le t \le 60$ by setting the derivative of $ds/dt$ to zero.

## Solution

With hands of length 6 and 8 inches and $\phi = \dfrac{11\pi t}{360}$ ($t$ in minutes), Problem 73 gives

$$s^2 = 100 - 96\cos\phi, \qquad \frac{ds}{dt} = \frac{22\pi}{15}\cdot\frac{\sin\phi}{\sqrt{100 - 96\cos\phi}}.$$

The constant factor does not affect the maximum. Set $c = \cos\phi$ and maximize

$$h^2 = \frac{\sin^2\phi}{100 - 96\cos\phi} = \frac{1 - c^2}{100 - 96c}.$$

Differentiating with respect to $c$:

$$\frac{d}{dc}(h^2) = \frac{-2c(100 - 96c) - (1 - c^2)(-96)}{(100 - 96c)^2} = \frac{96c^2 - 200c + 96}{(100 - 96c)^2}.$$

Set the numerator to zero: $96c^2 - 200c + 96 = 0$, that is $12c^2 - 25c + 12 = 0$, whose roots are $c = \dfrac{25 \pm 7}{24}$, so $c = \dfrac{3}{4}$ or $c = \dfrac{4}{3}$ (impossible). Hence $\cos\phi = \dfrac{3}{4}$ at the maximum.

Then $\phi = \arccos\dfrac{3}{4} \approx 0.7227$ rad and

$$t = \frac{360\phi}{11\pi} \approx \frac{360(0.7227)}{11\pi} \approx 7.53 \text{ min}.$$

The distance is growing fastest at about $7.5$ minutes past 12:00, that is, at about 12:07:32.
