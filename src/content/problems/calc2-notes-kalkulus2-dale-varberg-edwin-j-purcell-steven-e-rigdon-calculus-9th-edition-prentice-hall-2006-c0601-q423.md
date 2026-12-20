---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q423"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 34
question_label: "12.3 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that

$$\lim_{(x,y)\to(a,b)}\left[f(x,y)+g(x,y)\right] = \lim_{(x,y)\to(a,b)}f(x,y) + \lim_{(x,y)\to(a,b)}g(x,y)$$

provided that the latter two limits exist.

## Hint

Use the definition of limit with $\epsilon/2$ for each function.

## Solution

Let $L$ and $M$ be the two limits. Given $\epsilon>0$, choose $\delta_1>0$ such that $|f(x,y)-L|<\epsilon/2$ when $0<\sqrt{(x-a)^2+(y-b)^2}<\delta_1$, and $\delta_2>0$ such that $|g(x,y)-M|<\epsilon/2$ when $0<\sqrt{(x-a)^2+(y-b)^2}<\delta_2$. Let $\delta = \min(\delta_1,\delta_2)$. Then, for $0<\sqrt{(x-a)^2+(y-b)^2}<\delta$,

$$|(f+g)-(L+M)| \le |f-L|+|g-M| < \frac{\epsilon}{2}+\frac{\epsilon}{2} = \epsilon.$$

Hence the limit of the sum is $L+M$.
