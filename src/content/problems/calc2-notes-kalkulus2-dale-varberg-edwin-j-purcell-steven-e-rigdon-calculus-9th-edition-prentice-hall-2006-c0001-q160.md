---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 77
question_label: "77"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q160.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

The formula $\frac{1}{R} = \frac{1}{R_{1}}+\frac{1}{R_{2}}+\frac{1}{R_{3}}$ gives the total resistance $R$ in an electric circuit due to three resistances, $R_{1}$, $R_{2}$, and $R_{3}$, connected in parallel. If $10 \leq R_{1} \leq 20$, $20 \leq R_{2} \leq 30$, and $30 \leq R_{3} \leq 40$, find the range of values for $R$.

## Hint

$1/R$ is largest when the resistances are smallest, and $R$ decreases as $1/R$ increases. Compute the extreme values of $1/R$.

## Solution

The sum $S = \frac{1}{R} = \frac{1}{R_{1}}+\frac{1}{R_{2}}+\frac{1}{R_{3}}$ ranges from $\frac{1}{20}+\frac{1}{30}+\frac{1}{40} = \frac{13}{120}$ to $\frac{1}{10}+\frac{1}{20}+\frac{1}{30} = \frac{22}{120} = \frac{11}{60}$. Since $R = 1/S$ is decreasing in $S$, $R$ ranges from $\frac{60}{11}$ to $\frac{120}{13}$:
$$\boxed{\frac{60}{11} \leq R \leq \frac{120}{13}}$$
(approximately $5.45 \leq R \leq 9.23$ ohms).
