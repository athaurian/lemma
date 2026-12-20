---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q290"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 14
question_label: "9.3 Exercise 14"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q290.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-22, use any test developed so far, including any from Section 9.2, to decide about the convergence or divergence of the series. Give a reason for your conclusion.

14. $\sum_{k=1}^{\infty}\left(\dfrac{3}{\pi}\right)^k$

## Hint

This is a geometric series with ratio $3/\pi$.

## Solution

This is a geometric series with ratio $r = 3/\pi$. Since $\pi > 3$, $|r| = 3/\pi < 1$, so the series **converges**, and

$$\sum_{k=1}^{\infty}\left(\frac{3}{\pi}\right)^k = \frac{3/\pi}{1-3/\pi} = \frac{3}{\pi-3}.$$
