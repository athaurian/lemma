---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q573
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 73
question_label: '73'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q573.py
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

The hour and minute hands of a clock are 6 and 8 inches long, respectively. How fast are the tips of the hands separating at 12:20 (see Figure 5). Hint: Law of Cosines.

## Hint

If $\phi$ is the angle between the hands and $s$ the distance between the tips, then $s^2 = 6^2 + 8^2 - 2 \cdot 6 \cdot 8\cos\phi$. Differentiate with respect to time in minutes.

## Solution

Let $t$ be in minutes and let $\phi$ be the angle between the hands. The minute hand sweeps $\pi/30$ rad/min and the hour hand $\pi/360$ rad/min, so

$$\phi = \left(\frac{\pi}{30} - \frac{\pi}{360}\right)t = \frac{11\pi t}{360}, \qquad \frac{d\phi}{dt} = \frac{11\pi}{360}.$$

By the Law of Cosines,

$$s^2 = 6^2 + 8^2 - 2\cdot 6 \cdot 8\cos\phi = 100 - 96\cos\phi.$$

Differentiating with respect to $t$:

$$2s\frac{ds}{dt} = 96\sin\phi \cdot \frac{d\phi}{dt} \implies \frac{ds}{dt} = \frac{48\sin\phi}{s}\cdot\frac{11\pi}{360}.$$

At 12:20, $t = 20$ and $\phi = \dfrac{220\pi}{360} = \dfrac{11\pi}{18} = 110^\circ$. Then

$$s = \sqrt{100 - 96\cos 110^\circ} \approx \sqrt{100 + 32.83} \approx 11.526 \text{ in}.$$

Therefore

$$\frac{ds}{dt} \approx \frac{48(0.9397)(0.09599)}{11.526} \approx 0.376 \text{ in/min}.$$

The tips are separating at about $0.38$ inches per minute (about $22.5$ inches per hour).
