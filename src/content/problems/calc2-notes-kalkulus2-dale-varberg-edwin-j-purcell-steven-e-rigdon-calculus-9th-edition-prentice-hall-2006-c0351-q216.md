---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q216
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q216.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

16. A tank initially contains 200 gallons of brine, with 50 pounds of salt in solution. Brine containing 2 pounds of salt per gallon is entering the tank at the rate of 4 gallons per minute and is flowing out at the same rate. If the mixture in the tank is kept uniform by constant stirring, find the amount of salt in the tank at the end of 40 minutes.

## Hint

Set up $dQ/dt = (\text{rate in}) - (\text{rate out})$ with $Q(t)$ the pounds of salt and $Q/200$ the outflow concentration.

## Solution

Let $Q(t)$ be the pounds of salt at time $t$. Salt enters at $2 \cdot 4 = 8$ pounds per minute. The volume stays at 200 gallons, so salt leaves at $\frac{Q}{200} \cdot 4 = \frac{Q}{50}$ pounds per minute:

$$\frac{dQ}{dt} = 8 - \frac{Q}{50}, \qquad Q(0) = 50.$$

This is linear: $Q' + \frac{Q}{50} = 8$, with integrating factor $e^{t/50}$:

$$Qe^{t/50} = 400e^{t/50} + C \quad\Rightarrow\quad Q = 400 + Ce^{-t/50}.$$

The initial condition gives $50 = 400 + C$, so $C = -350$ and

$$Q(t) = 400 - 350e^{-t/50}.$$

At $t = 40$,

$$Q(40) = 400 - 350e^{-4/5} \approx 242.74$$

pounds of salt.
