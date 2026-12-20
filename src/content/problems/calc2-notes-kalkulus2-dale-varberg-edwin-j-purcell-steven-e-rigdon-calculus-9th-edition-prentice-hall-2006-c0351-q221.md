---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q221
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q221.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

21. Find $I$ as a function of time for the circuit of Figure 5, assuming that the switch is closed and $I = 0$ at $t = 0$.

Figure description: Figure 5 shows a series circuit with a switch $S$, an AC source $E = 120\sin 377t$, and a resistor $R = 1000$ $\Omega$.

## Hint

With only a resistor and a source, Ohm's law gives $RI = E$ directly.

## Solution

The circuit contains only the source and the resistor, so

$$RI = E$$

and

$$I(t) = \frac{E}{R} = \frac{120\sin 377t}{1000} = 0.12\sin 377t.$$

This already satisfies $I(0) = 0$, so no further constant appears.
