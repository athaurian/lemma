---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q848
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q848.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

Suppose that glucose is infused into the bloodstream of a patient at the rate of 3 grams per minute, but that the patient's body converts and removes glucose from its blood at a rate proportional to the amount present (with constant of proportionality $0.02$). Let $Q(t)$ be the amount present at time $t$, with $Q(0) = 120$.

(a) Write the differential equation for $Q$.
(b) Solve this differential equation.
(c) Determine what happens to $Q$ in the long run.

## Hint

The rate of change is inflow minus removal: $Q' = 3-0.02Q$.

## Solution

(a) Rate of change = infusion - removal:
$$\frac{dQ}{dt} = 3-0.02Q,\qquad Q(0) = 120.$$

(b) The equation is linear (and separable). Write $Q' + 0.02Q = 3$, multiply by $e^{0.02t}$:
$$\left(Qe^{0.02t}\right)' = 3e^{0.02t} \Rightarrow Qe^{0.02t} = 150e^{0.02t}+C \Rightarrow Q = 150+Ce^{-0.02t}.$$
From $Q(0) = 120$: $C = -30$, so
$$Q(t) = 150-30e^{-0.02t}.$$

(c) As $t\to\infty$, $e^{-0.02t}\to 0$, so $Q\to 150$ grams: the glucose level approaches the equilibrium amount $150$ g, where infusion balances removal.
