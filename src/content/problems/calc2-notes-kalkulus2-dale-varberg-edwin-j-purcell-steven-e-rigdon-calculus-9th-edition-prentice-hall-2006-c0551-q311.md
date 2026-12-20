---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q311"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 21
question_label: "11.2 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

21. A wind with velocity $45$ miles per hour is blowing in the direction N $20^\circ$ W. An airplane that flies at $425$ miles per hour in still air is supposed to fly straight north. How should the airplane be headed and how fast will it then be flying with respect to the ground?

## Hint

The ground velocity is the sum of the air velocity and the wind velocity, and it must point north.

## Solution

Wind: $45$ mph toward N $20^\circ$ W, so $\mathbf{w} = \langle -45\sin 20^\circ,\, 45\cos 20^\circ\rangle = \langle -15.39,\, 42.29\rangle$.

Air velocity: $425\langle \sin h,\, \cos h\rangle$ for a heading $h$ east of north. The ground velocity must have zero east component:

$$425\sin h - 15.39 = 0 \quad\Longrightarrow\quad \sin h = 0.03621 \quad\Longrightarrow\quad h \approx 2.08^\circ.$$

So head N $2.08^\circ$ E. The ground speed is

$$g = 425\cos(2.08^\circ) + 42.29 \approx 424.72 + 42.29 \approx 467 \text{ mph}.$$
