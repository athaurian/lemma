---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q111"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 111
question_label: "12.8 Exercise 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q111.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-14, find the global maximum value and global minimum value of $f$ on $S$ and indicate where each occurs.

11. $f(x,y)=3x+4y$;

$S=\{(x,y):0\le x\le 1,\ -1\le y\le 1\}$

## Hint

A linear function has no interior extreme point, so its largest and smallest values on the rectangle sit at the four corners.

## Solution

$\nabla f=(3,4)$ never equals $\mathbf{0}$, so there is no critical point inside $S$. The extrema occur at the corners:

| $(x,y)$ | $3x+4y$ |
| --- | --- |
| $(0,-1)$ | $-4$ |
| $(0,1)$ | $4$ |
| $(1,-1)$ | $-1$ |
| $(1,1)$ | $7$ |

The **global maximum is $7$** at $(1,1)$ and the **global minimum is $-4$** at $(0,-1)$.
