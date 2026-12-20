---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 183
question_label: "12.9 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q183.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

29. Find the maximum and minimum of $f(x,y,z)=-x+2y+2z$ on the ellipse $x^{2}+y^{2}=2$, $y+2z=1$ (see Example 4).

## Hint

The second constraint solves for $z=\frac{1-y}{2}$, and the first is a circle. Substitute or parametrize $x=\sqrt2\cos t$, $y=\sqrt2\sin t$.

## Solution

With $z=\frac{1-y}{2}$,
$$f=-x+2y+1-y=1-x+y.$$
On $x^{2}+y^{2}=2$, write $x=\sqrt2\cos t$, $y=\sqrt2\sin t$:
$$f=1+\sqrt2(\sin t-\cos t)=1+2\sin\left(t-\frac{\pi}{4}\right).$$
Hence $-1\le f\le 3$.

The **maximum is $3$**, at $t=\frac{3\pi}{4}$, that is $(x,y,z)=(-1,1,0)$, and the **minimum is $-1$**, at $t=-\frac{\pi}{4}$, that is $(1,-1,1)$.
