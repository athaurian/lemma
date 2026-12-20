---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q91"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 63
question_label: "4.4 Exercise 63"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The water usage in a small town is measured in gallons per hour. A plot of this rate of usage is shown in Figure 6 for the hours midnight through noon for a particular day. Estimate the total amount of water used during this 12-hour period.

## Hint

Total usage is the area under the rate curve, so average the plotted rate over the 12 hours and multiply by 12.

## Solution

The total used is $\int_0^{12} r(t)\,dt$, the area under the curve of Figure 6.

Reading the rate at each hour from the graph (gallons per hour) and using the trapezoid rule with $h = 1$:

$$\begin{array}{c|ccccccccccccc} t & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 & 11 & 12 \\ \hline r(t) & 4.6 & 6.0 & 6.5 & 6.5 & 6.6 & 7.0 & 7.6 & 8.4 & 8.1 & 8.0 & 7.5 & 7.0 & 6.1 \end{array}$$

The trapezoid sum is
$$\frac{4.6}{2} + 6.0 + 6.5 + 6.5 + 6.6 + 7.0 + 7.6 + 8.4 + 8.1 + 8.0 + 7.5 + 7.0 + \frac{6.1}{2} \approx 84.5.$$
So the town used roughly $\boxed{85 \text{ gallons}}$ during the 12-hour period (the average rate is about 7 gallons per hour).
