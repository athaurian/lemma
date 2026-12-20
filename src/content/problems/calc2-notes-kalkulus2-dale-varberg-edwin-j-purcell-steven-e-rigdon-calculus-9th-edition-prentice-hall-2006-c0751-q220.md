---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q220"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 2
question_label: "15.3 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q220.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 794)"
rubric_files: []
has_diagram: false
---

## Problem

A spring with a spring constant $k$ of $100$ pounds per foot is loaded with a $1$-pound weight and brought to equilibrium. It is then stretched an additional $1$ inch and released. Find the equation of motion, the amplitude, and the period. Neglect friction.

## Hint

$m = w/g = 1/32$ slug and $\omega = \sqrt{k/m}$.

## Solution

Here $m = 1/32$ slug and $k = 100$ lb/ft, so $\omega = \sqrt{100\cdot 32} = 40\sqrt{2}$ rad/s. With the initial stretch $1$ in $= 1/12$ ft and zero velocity,
$$y = \frac{1}{12}\cos\left(40\sqrt{2}\,t\right)\text{ ft}.$$
The amplitude is $\frac{1}{12}$ ft $= 1$ in, and the period is
$$T = \frac{2\pi}{40\sqrt{2}} = \frac{\pi}{20\sqrt{2}} \approx 0.111\text{ s}.$$
