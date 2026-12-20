---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q150"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 150
question_label: "12.8 Exercise 50"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q150.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

50. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=(\sin x)/(6+x+|y|)$; $-3\le x\le 3$, $-3\le y\le 3$; global maximum and global minimum.

## Hint

For $\sin x>0$ the denominator should be as small as possible, so $y=0$. For $\sin x<0$ the denominator should be as large as possible, so $|y|=3$. Each case reduces to one variable.

## Solution

Since $\sin x$ changes sign on $[-3,3]$:

- If $\sin x>0$, $f$ is largest when $|y|=0$, and we maximize $h(x)=\frac{\sin x}{6+x}$.
- If $\sin x<0$, $f$ is smallest when $|y|=3$, and we minimize $\frac{\sin x}{9}$.

A numerical search, a fine grid followed by local refinement, gives:

- **Global maximum** $\approx 0.1333$ at $(1.4371,0)$, where $h'(x)=\frac{\cos x\,(6+x)-\sin x}{(6+x)^{2}}=0$.
- **Global minimum** $\approx -0.2319$ at $(-1.8048,0)$, where the same equation $h'(x)=0$ holds with $\sin x<0$.

The remaining boundary values are smaller in absolute value, for example $f=\frac{\sin 3}{9}\approx 0.0157$ at $x=3$.
