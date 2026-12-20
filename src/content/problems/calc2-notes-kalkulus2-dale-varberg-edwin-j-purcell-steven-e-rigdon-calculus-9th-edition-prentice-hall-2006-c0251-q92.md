---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q92"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 64
question_label: "4.4 Exercise 64"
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

Figure 7 shows the rate of oil consumption in million barrels per year for the United States from 1973 to 2003. Approximately how many barrels of oil were consumed between 1990 and 2000?

## Hint

Integrate the rate over $[1990, 2000]$, that is, multiply the average annual consumption read from the graph by 10 years.

## Solution

Total consumption is the area under the rate curve of Figure 7 between 1990 and 2000.

Reading the graph at 1990, 1992, 1994, 1996, 1998 and 2000 gives roughly $6300$, $6350$, $6500$, $6700$, $7000$ and $7200$ million barrels per year. A trapezoid estimate with these values (spacing 2 years) is
$$2\left(\frac{6300}{2} + 6350 + 6500 + 6700 + 7000 + \frac{7200}{2}\right) \approx 2\cdot 33{,}850 = 67{,}700.$$
So approximately $\boxed{6.8 \times 10^4 \text{ million barrels}}$ (about 68 billion barrels) were consumed in that decade, based on an average rate of roughly 6700 million barrels per year over 10 years.
