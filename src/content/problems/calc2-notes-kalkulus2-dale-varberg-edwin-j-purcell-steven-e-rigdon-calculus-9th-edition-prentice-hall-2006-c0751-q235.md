---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q235"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 17
question_label: "15.3 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 795)"
rubric_files: []
has_diagram: false
---

## Problem

Refer to Figure 9, which shows a pendulum bob of mass $m$ supported by a weightless wire of length $L$. Derive the equation of motion; that is, derive the differential equation satisfied by $\theta$. Suggestion: Use the fact from Section 11.7 that the scalar tangential component of the acceleration is $d^2s/dt^2$, where $s$ measures arc length in the counterclockwise direction.

## Hint

$s = L\theta$, and the tangential component of the gravitational force is $-mg\sin\theta$.

## Solution

With $s = L\theta$ measured counterclockwise, the tangential acceleration is $\frac{d^2s}{dt^2} = L\theta''$. The only tangential force is the component of gravity, $-mg\sin\theta$ (the tension is radial). Newton's second law gives
$$mL\theta'' = -mg\sin\theta,$$
that is,
$$\theta'' + \frac{g}{L}\sin\theta = 0.$$
