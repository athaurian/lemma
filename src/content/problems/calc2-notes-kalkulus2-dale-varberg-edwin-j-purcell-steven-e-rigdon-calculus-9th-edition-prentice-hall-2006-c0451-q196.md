---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "9.1 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 31-36, write the first four terms of the sequence $\{a_n\}$. Then use Theorem D to show that the sequence converges.

31. $a_n = \dfrac{4n-3}{2^n}$

## Hint

Compare consecutive terms to find where the sequence starts decreasing, and note it is positive.

## Solution

The first four terms are

$$\frac{1}{2},\ \frac{5}{4},\ \frac{9}{8},\ \frac{13}{16}.$$

Each term is positive, so the sequence is bounded below by $0$. Also

$$\frac{a_{n+1}}{a_n} = \frac{4n+1}{2(4n-3)} < 1 \iff 4n+1 < 8n-6 \iff n > \frac{7}{4},$$

so the sequence is decreasing for $n \ge 2$. A decreasing sequence bounded below converges by Theorem D (the finitely many initial terms do not matter). Its limit is $0$, since $2^n$ grows faster than $4n-3$.
