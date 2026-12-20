---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q298"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 22
question_label: "9.3 Exercise 22"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q298.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-22, use any test developed so far, including any from Section 9.2, to decide about the convergence or divergence of the series. Give a reason for your conclusion.

22. $\sum_{k=1}^{\infty}\dfrac{1}{1+4k^2}$

## Hint

Compare with $\sum 1/(4k^2)$.

## Solution

For $k \ge 1$,

$$0 < \frac{1}{1+4k^2} < \frac{1}{4k^2}.$$

Since $\sum 1/k^2$ is a convergent $p$-series ($p = 2$), $\sum 1/(4k^2)$ converges, and by the Ordinary Comparison Test the series **converges**.
