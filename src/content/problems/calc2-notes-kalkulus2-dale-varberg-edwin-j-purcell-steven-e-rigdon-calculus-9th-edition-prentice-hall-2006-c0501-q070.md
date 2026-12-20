---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q070"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 30
question_label: "9.9 Exercise 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q070.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$|\tan c+\sec c|; \quad \left[0,\frac{\pi}{4}\right]$$

## Hint

On this interval both $\tan c$ and $\sec c$ are positive and increasing.

## Solution

On $[0,\pi/4]$, $\tan c\ge 0$ and $\sec c\ge 1$, so $|\tan c+\sec c|=\tan c+\sec c$. Since

$$(\tan c+\sec c)'=\sec^2 c+\sec c\tan c>0,$$

the expression is increasing and its maximum is at $c=\pi/4$:

$$\tan\frac{\pi}{4}+\sec\frac{\pi}{4}=1+\sqrt{2}\approx 2.41421.$$

A good bound is $1+\sqrt{2}<2.415$ (a cruder one is $2.5$).
