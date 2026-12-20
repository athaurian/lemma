---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q571
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 71
question_label: '71'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q571.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
references:
- kind: figure
  label: "Figure 4"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 133
  excerpt: "Figure 4"
has_diagram: false
---

## Problem

Do Problem 70, assuming that the wheel is rotating at 60 revolutions per minute and $t$ is measured in seconds.

## Hint

60 revolutions per minute is 1 revolution per second, so the angle is $2\pi t$ radians. Repeat the distance-formula argument of Problem 70 with this angle.

## Solution

At 60 rpm the wheel makes one revolution per second, so the angular speed is $2\pi$ radians per second. Starting from $(1, 0)$:

$$P(t) = (\cos 2\pi t, \sin 2\pi t).$$

With $Q = (0, y)$ and $|PQ| = 5$:

$$(\cos 2\pi t)^2 + (y - \sin 2\pi t)^2 = 25,$$

so, taking $Q$ above the wheel,

$$y = \sin 2\pi t + \sqrt{25 - \cos^2 2\pi t}.$$

Differentiating:

$$\frac{dy}{dt} = 2\pi\cos 2\pi t + \frac{1}{2\sqrt{25 - \cos^2 2\pi t}} \cdot (2\sin 2\pi t \cos 2\pi t \cdot 2\pi).$$

Since $2\sin 2\pi t\cos 2\pi t = \sin 4\pi t$,

$$v_Q = 2\pi\cos 2\pi t + \frac{\pi\sin 4\pi t}{\sqrt{25 - \cos^2 2\pi t}}.$$
