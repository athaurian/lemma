---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q215
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q215.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

15. A tank contains 20 gallons of a solution, with 10 pounds of chemical A in the solution. At a certain instant, we begin pouring in a solution containing the same chemical in a concentration of 2 pounds per gallon. We pour at a rate of 3 gallons per minute while simultaneously draining off the resulting (well-stirred) solution at the same rate. Find the amount of chemical A in the tank after 20 minutes.

## Hint

Set up a balance for $Q(t)$, the pounds of chemical A. The inflow rate is constant and the outflow rate is proportional to $Q/20$.

## Solution

Let $Q(t)$ be the pounds of chemical A in the tank after $t$ minutes. Liquid enters at 3 gallons per minute with 2 pounds per gallon, which adds 6 pounds per minute. The volume stays at 20 gallons (3 gallons in and 3 gallons out), which means the mixture leaves at concentration $Q/20$ and the outflow removes $\frac{3Q}{20}$ pounds per minute. The balance is

$$\frac{dQ}{dt} = 6 - \frac{3Q}{20}, \qquad Q(0) = 10.$$

This is linear: $Q' + \frac{3}{20}Q = 6$, with integrating factor $e^{3t/20}$:

$$Qe^{3t/20} = 40e^{3t/20} + C \quad\Rightarrow\quad Q = 40 + Ce^{-3t/20}.$$

The initial condition gives $10 = 40 + C$, which means $C = -30$, and

$$Q(t) = 40 - 30e^{-3t/20}.$$

At $t = 20$,

$$Q(20) = 40 - 30e^{-3} \approx 38.51$$

pounds of chemical A.
