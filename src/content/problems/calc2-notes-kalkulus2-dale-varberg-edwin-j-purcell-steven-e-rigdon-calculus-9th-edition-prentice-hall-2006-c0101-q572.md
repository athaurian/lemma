---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q572
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 72
question_label: '72'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q572.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

The dial of a standard clock has a 10-centimeter radius. One end of an elastic string is attached to the rim at 12 and the other to the tip of the 10-centimeter minute hand. At what rate is the string stretching at 12:15 (assuming that the clock is not slowed down by this stretching)?

## Hint

Let $t$ be in minutes and let $\theta = \pi t/30$ be the angle of the minute hand from 12. Write the string length $s$ with the distance formula between $(0, 10)$ and $(10\sin\theta, 10\cos\theta)$.

## Solution

Place the dial center at the origin, with 12 at $(0, 10)$. After $t$ minutes the minute hand makes the angle

$$\theta = \frac{2\pi t}{60} = \frac{\pi t}{30}$$

with the 12 o'clock direction, so its tip is $(10\sin\theta, 10\cos\theta)$. The string length $s$ satisfies

$$s^2 = (10\sin\theta)^2 + (10\cos\theta - 10)^2 = 100\sin^2\theta + 100(\cos\theta - 1)^2.$$

Expanding:

$$s^2 = 100(\sin^2\theta + \cos^2\theta - 2\cos\theta + 1) = 200(1 - \cos\theta) = 400\sin^2\frac{\theta}{2},$$

so $s = 20\sin\dfrac{\theta}{2}$ (for $0 \le \theta \le 2\pi$). Differentiating with $\dfrac{d\theta}{dt} = \dfrac{\pi}{30}$:

$$\frac{ds}{dt} = 20\cos\frac{\theta}{2} \cdot \frac{1}{2} \cdot \frac{\pi}{30} = \frac{\pi}{3}\cos\frac{\theta}{2}.$$

At 12:15, $t = 15$ and $\theta = \dfrac{15\pi}{30} = \dfrac{\pi}{2}$, so $\dfrac{\theta}{2} = \dfrac{\pi}{4}$ and

$$\frac{ds}{dt} = \frac{\pi}{3} \cdot \frac{\sqrt{2}}{2} = \frac{\pi\sqrt{2}}{6} \approx 0.741 \text{ cm/min}.$$
