---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q260"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-sample-test"
question_number: 14
question_label: "Sample Test Problem 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q260.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that glucose is infused into the bloodstream of a patient at the rate of $3$ grams per minute, but that the patient's body converts and removes glucose from its blood at a rate proportional to the amount present (with constant of proportionality $0.02$). If $Q(t)$ is the amount present at time $t$ and $Q(0) = 120$,
(a) write the differential equation for $Q$;
(b) solve this differential equation;
(c) determine what happens to $Q$ in the long run.

## Hint

Infusion adds $3$ g/min and removal subtracts $0.02Q$ g/min.

## Solution

(a) $\dfrac{dQ}{dt} = 3 - 0.02Q$.

(b) Rewrite $Q' + 0.02Q = 3$. The solution is $Q = 150 + Ce^{-0.02t}$, and $Q(0) = 120$ gives $C = -30$:
$$Q(t) = 150 - 30e^{-0.02t}.$$

(c) As $t \to \infty$, $e^{-0.02t} \to 0$, so $Q \to 150$ grams, the equilibrium amount where infusion balances removal.
