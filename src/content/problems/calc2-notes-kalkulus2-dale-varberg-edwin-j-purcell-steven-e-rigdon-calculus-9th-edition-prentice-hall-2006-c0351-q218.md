---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q218
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q218.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

18. A tank initially contains 50 gallons of brine, with 30 pounds of salt in solution. Water runs into the tank at 3 gallons per minute and the well-stirred solution runs out at 2 gallons per minute. How long will it be until there are 25 pounds of salt in the tank?

## Hint

Water entering carries no salt, so $Q' = -2Q/(50 + t)$ with $V(t) = 50 + t$. The equation is separable.

## Solution

Let $Q(t)$ be the pounds of salt after $t$ minutes. The volume is $V(t) = 50 + (3 - 2)t = 50 + t$, and no salt enters, so

$$Q' = -\frac{2Q}{50 + t}, \qquad Q(0) = 30.$$

Separating variables,

$$\frac{dQ}{Q} = -\frac{2}{50 + t}dt,$$

so

$$\ln Q = -2\ln(50 + t) + K$$

and

$$Q = \frac{C}{(50 + t)^{2}}.$$

The initial condition gives $30 = \frac{C}{2500}$, so $C = 75000$ and

$$Q(t) = \frac{75000}{(50 + t)^{2}}.$$

Setting $Q = 25$:

$$\frac{75000}{(50 + t)^{2}} = 25 \quad\Rightarrow\quad (50 + t)^{2} = 3000 \quad\Rightarrow\quad 50 + t = 10\sqrt{30},$$

since $t \ge 0$. Therefore

$$t = 10\sqrt{30} - 50 \approx 4.77$$

minutes.
