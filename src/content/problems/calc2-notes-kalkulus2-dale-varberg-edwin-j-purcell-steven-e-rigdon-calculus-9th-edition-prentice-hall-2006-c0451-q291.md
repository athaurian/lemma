---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q291"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 15
question_label: "9.3 Exercise 15"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q291.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-22, use any test developed so far, including any from Section 9.2, to decide about the convergence or divergence of the series. Give a reason for your conclusion.

15. $\sum_{k=1}^{\infty}\left[\left(\dfrac{1}{2}\right)^k + \dfrac{k-1}{2k+1}\right]$

## Hint

Look at the limit of the general term.

## Solution

The second summand tends to

$$\lim_{k\to\infty}\frac{k-1}{2k+1} = \frac{1}{2} \ne 0,$$

while $(1/2)^k \to 0$. Hence the $k$th term of the series tends to $1/2 \ne 0$, and by the $n$th-Term Test the series **diverges**.
