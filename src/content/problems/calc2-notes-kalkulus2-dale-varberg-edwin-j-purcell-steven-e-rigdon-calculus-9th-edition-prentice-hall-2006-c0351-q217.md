---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q217
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q217.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

17. A tank initially contains 120 gallons of pure water. Brine with 1 pound of salt per gallon flows into the tank at 4 gallons per minute, and the well-stirred solution runs out at 6 gallons per minute. How much salt is in the tank after $t$ minutes, $0 \le t \le 60$?

## Hint

The volume shrinks, $V(t) = 120 - 2t$, so the outflow concentration is $Q/(120 - 2t)$. Solve the linear equation $Q' + \frac{3}{60-t}Q = 4$.

## Solution

Let $Q(t)$ be the pounds of salt after $t$ minutes. The volume is

$$V(t) = 120 + (4 - 6)t = 120 - 2t = 2(60 - t),$$

so the tank empties at $t = 60$, which is why the problem stops there. Salt enters at $1 \cdot 4 = 4$ pounds per minute and leaves at $\frac{Q}{V}\cdot 6$ pounds per minute:

$$Q' = 4 - \frac{6Q}{120 - 2t} = 4 - \frac{3Q}{60 - t}, \qquad Q(0) = 0.$$

In standard form $Q' + \frac{3}{60-t}Q = 4$. Since $\int\frac{3}{60-t}dt = -3\ln(60 - t)$, the integrating factor is $(60 - t)^{-3}$. Multiplying both sides,

$$\frac{d}{dt}\left(Q(60 - t)^{-3}\right) = 4(60 - t)^{-3}.$$

Because $\frac{d}{dt}(60 - t)^{-2} = 2(60 - t)^{-3}$, integrating gives

$$Q(60 - t)^{-3} = 2(60 - t)^{-2} + C$$

and

$$Q = 2(60 - t) + C(60 - t)^{3}.$$

The initial condition $Q(0) = 0$ gives $0 = 120 + C\cdot 60^{3}$, so $C = -\frac{1}{1800}$ and

$$Q(t) = 2(60 - t) - \frac{(60 - t)^{3}}{1800}, \qquad 0 \le t \le 60.$$

Check: $Q' = -2 + \frac{(60-t)^{2}}{600}$ and $4 - \frac{3Q}{60-t} = 4 - 6 + \frac{(60-t)^{2}}{600} = -2 + \frac{(60-t)^{2}}{600}$.
