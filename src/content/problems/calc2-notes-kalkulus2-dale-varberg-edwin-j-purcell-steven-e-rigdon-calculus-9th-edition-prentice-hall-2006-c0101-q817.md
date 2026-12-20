---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q817
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q817.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

Chris, who is 6 feet tall, is walking away from a street light pole 30 feet high at a rate of 2 feet per second.

(a) How fast is his shadow increasing in length when Chris is 24 feet from the pole? 30 feet?

(b) How fast is the tip of his shadow moving?

(c) To follow the tip of his shadow, at what angular rate must Chris be lifting his eyes when his shadow is 6 feet long?

## Hint

Similar triangles relate the shadow length $s$ to Chris's distance $x$ from the pole.

## Solution

Let $x$ be Chris's distance from the pole and $s$ the length of his shadow, both in feet. The pole and Chris are both vertical, so the triangles formed by the pole and by Chris with the tip of the shadow are similar:
$$\frac{6}{s} = \frac{30}{x + s}.$$
Cross-multiplying, $6x + 6s = 30s$, hence $24s = 6x$ and
$$s = \frac{x}{4}.$$

(a) Differentiating, $\dfrac{ds}{dt} = \dfrac{1}{4}\dfrac{dx}{dt} = \dfrac{1}{4}(2) = \dfrac{1}{2}$. The shadow is increasing at $\dfrac{1}{2}$ foot per second, and the answer is the same whether Chris is 24 feet or 30 feet from the pole.

(b) The tip of the shadow is at distance $x + s = \dfrac{5x}{4}$ from the pole, so its speed is $\dfrac{5}{4}(2) = \dfrac{5}{2}$ feet per second.

(c) Let $\phi$ be the angle below the horizontal from Chris's eyes to the tip of his shadow. Then $\tan\phi = \dfrac{6}{s}$, and at $s = 6$ feet we get $\tan\phi = 1$, so $\phi = \dfrac{\pi}{4}$ and $\sec^2\phi = 2$. Differentiating $\tan\phi = \dfrac{6}{s}$,
$$\sec^2\phi\,\frac{d\phi}{dt} = -\frac{6}{s^2}\frac{ds}{dt}.$$
At $s = 6$ and $ds/dt = \dfrac{1}{2}$,
$$2\frac{d\phi}{dt} = -\frac{6}{36}\left(\frac{1}{2}\right) = -\frac{1}{12}, \qquad \frac{d\phi}{dt} = -\frac{1}{24}.$$
The angle of his line of sight is changing at $\dfrac{1}{24}$ radian per second, so he must lift his eyes at that rate.
