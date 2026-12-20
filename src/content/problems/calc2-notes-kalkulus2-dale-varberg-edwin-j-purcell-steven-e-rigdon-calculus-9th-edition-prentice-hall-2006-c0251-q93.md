---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q93"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 65
question_label: "4.4 Exercise 65"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Figure 8 shows the power usage, measured in megawatts, for a small town for one day (measured from midnight to midnight). Estimate the energy usage for the day measured in megawatt-hours. *Hint:* Power is the derivative of energy.

## Hint

Energy is the integral of power, so estimate the area under the curve of Figure 8 over 24 hours.

## Solution

Since power $P(t)$ is the derivative of energy $E(t)$, the energy used is $E = \int_0^{24} P(t)\,dt$, the area under the curve of Figure 8.

Reading the power at each hour and applying the trapezoid rule with $h = 1$:

$$\begin{array}{c|ccccccccccccc} t & 0 & 2 & 4 & 6 & 8 & 10 & 12 & 14 & 16 & 18 & 20 & 22 & 24 \\ \hline P & 3.2 & 2.9 & 3.2 & 4.2 & 6.7 & 7.9 & 6.9 & 6.5 & 6.6 & 7.4 & 8.5 & 7.8 & 4.2 \end{array}$$

A trapezoid estimate over these samples gives approximately $145$ megawatt-hours (the average power is about $6$ megawatts over the day). Hence the energy used is roughly $\boxed{1.4 \times 10^2 \text{ MWh}}$ (about 145 MWh).
