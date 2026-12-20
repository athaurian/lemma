---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q069"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 29
question_label: "9.9 Exercise 29"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q069.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$|e^{2c}+e^{-2c}|; \quad [0,3]$$

## Hint

The expression equals $2\cosh 2c$, which is increasing for $c\ge 0$.

## Solution

Let $h(c)=e^{2c}+e^{-2c}$. Then

$$h'(c)=2e^{2c}-2e^{-2c}=2e^{-2c}\left(e^{4c}-1\right)\ge 0 \quad (c\ge 0),$$

so $h$ is increasing on $[0,3]$ and its maximum is attained at $c=3$:

$$h(3)=e^6+e^{-6}\approx 403.42879+0.00248=403.43127.$$

A good bound is therefore $e^6+e^{-6}<403.44$ (a cruder one is $2e^6$).
