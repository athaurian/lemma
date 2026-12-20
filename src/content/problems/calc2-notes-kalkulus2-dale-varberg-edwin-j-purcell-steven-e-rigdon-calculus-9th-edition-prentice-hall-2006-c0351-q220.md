---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q220
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q220.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

20. Find $I$ as a function of time for the circuit of Figure 4, assuming that the switch is closed and $I = 0$ at $t = 0$.

Figure description: Figure 4 shows a series circuit with a switch $S$, an AC source $E = 120\sin 377t$, and an inductor $L = 3.5$ H.

## Hint

This circuit has no resistor, so $L\frac{dI}{dt} = 120\sin 377t$. Integrate and use $I(0) = 0$.

## Solution

The circuit contains only the source and the inductor, so

$$L\frac{dI}{dt} = E = 120\sin 377t.$$

With $L = 3.5$ H,

$$\frac{dI}{dt} = \frac{120}{3.5}\sin 377t,$$

and integrating,

$$I = -\frac{120}{3.5 \cdot 377}\cos 377t + C.$$

The condition $I(0) = 0$ gives $C = \frac{120}{3.5 \cdot 377} = \frac{240}{2639}$, so

$$I(t) = \frac{240}{2639}\left(1 - \cos 377t\right).$$

Check: $I' = \frac{240 \cdot 377}{2639}\sin 377t = \frac{120}{3.5}\sin 377t$, and $3.5\,I' = 120\sin 377t$.
