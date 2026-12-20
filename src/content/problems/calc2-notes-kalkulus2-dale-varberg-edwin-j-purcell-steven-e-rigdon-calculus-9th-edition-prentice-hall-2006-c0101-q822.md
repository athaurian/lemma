---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q822
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q822.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

The hands on a clock are of length 5 inches (minute hand) and 4 inches (hour hand). How fast is the distance between the tips of the hands changing at 3:00?

## Hint

Use the law of cosines with the angle between the hands, and note that the minute hand gains on the hour hand at $\frac{11\pi}{360}$ radians per minute.

## Solution

Let $\phi$ be the angle between the hands and $D$ the distance between their tips. By the law of cosines,
$$D^2 = 5^2 + 4^2 - 2(5)(4)\cos\phi = 41 - 40\cos\phi.$$
The minute hand turns at $\dfrac{2\pi}{60} = \dfrac{\pi}{30}$ radians per minute and the hour hand at $\dfrac{2\pi}{720} = \dfrac{\pi}{360}$ radians per minute, so the angle between them changes at
$$\frac{d\phi}{dt} = -\left(\frac{\pi}{30} - \frac{\pi}{360}\right) = -\frac{11\pi}{360}$$
radians per minute right after 3:00, when the minute hand is catching up with the hour hand.

At 3:00, $\phi = \dfrac{\pi}{2}$ and $D = \sqrt{41}$. Differentiating $D^2 = 41 - 40\cos\phi$,
$$2D\frac{dD}{dt} = 40\sin\phi\,\frac{d\phi}{dt}, \qquad \frac{dD}{dt} = \frac{20\sin\phi\,\frac{d\phi}{dt}}{D}.$$
Substituting $\sin\dfrac{\pi}{2} = 1$ and $\dfrac{d\phi}{dt} = -\dfrac{11\pi}{360}$,
$$\frac{dD}{dt} = \frac{20\left(-\dfrac{11\pi}{360}\right)}{\sqrt{41}} = -\frac{11\pi}{18\sqrt{41}} \approx -0.300.$$
The distance between the tips is decreasing at $\dfrac{11\pi}{18\sqrt{41}}$ inches per minute, about $0.300$ inches per minute.
