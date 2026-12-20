---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q204"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "9.1 Exercise 39"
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

39. Find $\lim_{n\to\infty} u_n$ of Problem 37 algebraically. Hint: Let $u = \lim_{n\to\infty} u_n$. Then, since $u_{n+1} = \sqrt{3+u_n}$, $u = \sqrt{3+u}$. Now square both sides and solve for $u$.

## Hint

Square $u = \sqrt{3+u}$ and keep the positive root.

## Solution

The limit exists by Problem 38. Passing to the limit in $u_{n+1} = \sqrt{3+u_n}$ gives $u = \sqrt{3+u}$, so

$$u^2 = 3 + u \iff u^2 - u - 3 = 0 \iff u = \frac{1 \pm \sqrt{13}}{2}.$$

Since every $u_n > 0$, the limit must be nonnegative, so

$$\lim_{n\to\infty} u_n = \frac{1+\sqrt{13}}{2} \approx 2.3028.$$
