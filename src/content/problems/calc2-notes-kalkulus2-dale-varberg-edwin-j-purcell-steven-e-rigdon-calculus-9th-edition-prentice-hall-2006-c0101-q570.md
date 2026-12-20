---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q570
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 70
question_label: '70'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q570.py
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

Consider the wheel-piston device in Figure 4. The wheel has radius 1 foot and rotates counterclockwise at 2 radians per second. The connecting rod is 5 feet long. The point $P$ is at $(1, 0)$ at time $t = 0$.

(a) Find the coordinates of $P$ at time $t$.

(b) Find the y-coordinate of $Q$ at time $t$ (the x-coordinate is always zero).

(c) Find the velocity of $Q$ at time $t$. You will need the fact that $D_u(\sqrt{u}) = 1/(2\sqrt{u})$.

## Hint

$P$ moves on the unit circle with angle $2t$. $Q$ lies on the y-axis with $|PQ| = 5$, so use the distance formula and solve for the y-coordinate.

## Solution

(a) The wheel has radius $1$ and angular speed $2$ rad/s, so starting from $(1, 0)$,

$$P(t) = (\cos 2t, \sin 2t).$$

(b) Let $Q = (0, y)$. Since the rod has length $5$,

$$(\cos 2t)^2 + (y - \sin 2t)^2 = 25,$$

so

$$y - \sin 2t = \pm\sqrt{25 - \cos^2 2t}.$$

$Q$ stays above the wheel, so we take the plus sign:

$$y = \sin 2t + \sqrt{25 - \cos^2 2t}.$$

(c) Differentiate with respect to $t$:

$$\frac{dy}{dt} = 2\cos 2t + \frac{1}{2\sqrt{25 - \cos^2 2t}} \cdot (2\sin 2t\cos 2t \cdot 2).$$

Since $2\sin 2t\cos 2t = \sin 4t$,

$$v_Q = 2\cos 2t + \frac{\sin 4t}{\sqrt{25 - \cos^2 2t}}.$$

For example, at $t = 0$ the piston moves at $2$ ft/s.
