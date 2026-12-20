---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q814
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q814.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

Two ships sail from the same island port, one going north at 24 knots (24 nautical miles per hour) and the other east at 30 knots. The northbound ship departed at 9:00 a.m. and the eastbound ship left at 11:00 a.m. How fast is the distance between them increasing at 2:00 p.m.? Hint: Let $t = 0$ at 11:00 a.m.

## Hint

At $t$ hours after 11:00 a.m. the ships are $24(t + 2)$ nautical miles north and $30t$ nautical miles east of the port.

## Solution

Let $t$ be the number of hours after 11:00 a.m. At that time the northbound ship, which left two hours earlier, is
$$y = 24(t + 2)$$
nautical miles north of port, and the eastbound ship is
$$x = 30t$$
nautical miles east. The distance $D$ between them satisfies $D^2 = x^2 + y^2$, so
$$\frac{dD}{dt} = \frac{x\frac{dx}{dt} + y\frac{dy}{dt}}{D}.$$
At 2:00 p.m., $t = 3$, giving $x = 90$ and $y = 120$, hence $D = \sqrt{90^2 + 120^2} = 150$. With $dx/dt = 30$ and $dy/dt = 24$,
$$\frac{dD}{dt} = \frac{90(30) + 120(24)}{150} = \frac{2700 + 2880}{150} = \frac{5580}{150} = 37.2.$$
The distance between the ships is increasing at $37.2$ knots.
