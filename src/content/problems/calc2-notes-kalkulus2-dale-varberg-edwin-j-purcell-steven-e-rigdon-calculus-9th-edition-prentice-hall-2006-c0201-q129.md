---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 36
question_label: "3.9 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The wolf population $P$ in a certain state has been growing at a rate proportional to the cube root of the population size. The population was estimated at 1000 in 1980 and at 1700 in 1990.

(a) Write the differential equation for $P$ at time $t$ with the two corresponding conditions.

(b) Solve the differential equation.

(c) When will the wolf population reach 4000?

## Hint

With $t$ in years after 1980: $dP/dt = k\sqrt[3]{P}$, $P(0) = 1000$, $P(10) = 1700$; separate variables.

## Solution

**(a)** Let $t$ be the number of years after 1980:
$$\frac{dP}{dt} = k\sqrt[3]{P}, \qquad P(0) = 1000, \quad P(10) = 1700.$$

**(b)** Separating: $P^{-1/3}\,dP = k\,dt$, so
$$\frac32 P^{2/3} = kt + C.$$
$P(0) = 1000$ gives $C = \frac32(100) = 150$. $P(10) = 1700$ gives
$$\frac32(1700)^{2/3} = 10k + 150 \quad\Longrightarrow\quad k \approx 6.366.$$
Hence
$$P^{2/3} = 100 + \frac{2k}{3}t \approx 100 + 4.244t \quad\Longrightarrow\quad \boxed{P(t) \approx (100 + 4.244t)^{3/2}}.$$

**(c)** $P = 4000$ when
$$(4000)^{2/3} = 100 + 4.244t \quad\Longrightarrow\quad t \approx \frac{251.98 - 100}{4.244} \approx 35.8.$$
That is about 35.8 years after 1980, near the end of $\boxed{2015}$.
