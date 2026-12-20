---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q071"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 31
question_label: "9.9 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q071.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$\left|\frac{4c}{\sin c}\right|; \quad \left[\frac{\pi}{4},\frac{\pi}{2}\right]$$

## Hint

Show that $c/\sin c$ is increasing on the interval, using $\tan c\ge c$.

## Solution

On $[\pi/4,\pi/2]$, $\sin c>0$, so $\left|\frac{4c}{\sin c}\right|=\frac{4c}{\sin c}$. Let $g(c)=\frac{c}{\sin c}$. Then

$$g'(c)=\frac{\sin c-c\cos c}{\sin^2 c}=\frac{\cos c(\tan c-c)}{\sin^2 c}\ge 0,$$

because $\cos c\ge 0$ and $\tan c\ge c$ on $[0,\pi/2)$. Hence the maximum is at $c=\pi/2$:

$$\frac{4(\pi/2)}{\sin(\pi/2)}=2\pi\approx 6.28319.$$

A good bound is $2\pi<6.284$ (a cruder one is $6.5$).
