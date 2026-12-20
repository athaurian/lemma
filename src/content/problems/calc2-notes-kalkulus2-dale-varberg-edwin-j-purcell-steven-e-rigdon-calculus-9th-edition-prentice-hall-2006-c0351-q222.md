---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q222
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q222.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

22. Suppose that tank 1 initially contains 100 gallons of solution, with 50 pounds of dissolved salt, and tank 2 contains 200 gallons, with 150 pounds of dissolved salt. Pure water flows into tank 1 at 2 gallons per minute, the well-mixed solution flows out and into tank 2 at the same rate, and finally, the solution in tank 2 drains away also at the same rate. Let $x(t)$ and $y(t)$ denote the amounts of salt in tanks 1 and 2, respectively, at time $t$. Find $y(t)$. Hint: First find $x(t)$ and use it in setting up the differential equation for tank 2.

## Hint

Both volumes stay constant. Solve $x' = -x/50$ first, then insert $x(t)$ into $y' = \frac{x}{50} - \frac{y}{100}$.

## Solution

Tank 1 contains 100 gallons, receives pure water and loses 2 gallons per minute, so

$$x' = -\frac{2x}{100} = -\frac{x}{50}, \qquad x(0) = 50,$$

which gives

$$x(t) = 50e^{-t/50}.$$

Tank 2 contains 200 gallons. Salt enters from tank 1 at $\frac{2x}{100} = \frac{x}{50}$ pounds per minute and leaves at $\frac{2y}{200} = \frac{y}{100}$ pounds per minute, so

$$y' = \frac{x}{50} - \frac{y}{100} = e^{-t/50} - \frac{y}{100}, \qquad y(0) = 150.$$

In standard form $y' + \frac{1}{100}y = e^{-t/50}$, with integrating factor $e^{t/100}$:

$$\frac{d}{dt}\left(ye^{t/100}\right) = e^{-t/100}.$$

Integrating,

$$ye^{t/100} = -100e^{-t/100} + C,$$

so

$$y = -100e^{-t/50} + Ce^{-t/100}.$$

The initial condition gives $150 = -100 + C$, so $C = 250$ and

$$y(t) = 250e^{-t/100} - 100e^{-t/50}.$$

Check: $y(0) = 150$ and $y' + y/100 = -2.5e^{-t/100} + 2e^{-t/50} - 2.5e^{-t/100} + e^{-t/50} = e^{-t/50}$.
