---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q140"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 34
question_label: "4.5 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Figure 11 shows temperature $T$ as a function of time $t$ (measured in hours past midnight) for one day in St. Louis, Missouri.

(a) Approximate the average temperature for the day.

(b) Must there be a time when the temperature is equal to the average temperature for the day? Explain.

## Hint

Sample the graph every few hours; for (b) apply the Mean Value Theorem for Integrals to a continuous temperature function.

## Solution

(a) Reading Figure 11 at 4-hour intervals: $T\approx 26,21,26,39,33,24,17$ at $t = 0,4,8,12,16,20,24$. The trapezoidal average is
$$\bar T\approx\frac{1}{24}\left(\frac{26+17}{2}+21+26+39+33+24\right)\cdot4\approx 27.$$
So the average temperature is about $\boxed{27^\circ\text{F}}$.

(b) $\boxed{\text{Yes}}$. Temperature is a continuous function of time, so by the Mean Value Theorem for Integrals there is a time $c$ in $[0,24]$ with $T(c) = \bar T$. In fact the graph crosses the average level several times.
