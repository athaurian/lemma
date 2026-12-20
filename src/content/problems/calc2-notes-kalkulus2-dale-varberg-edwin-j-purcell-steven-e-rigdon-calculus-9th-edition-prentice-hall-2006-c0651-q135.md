---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 135
question_label: "12.8 Exercise 35"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q135.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

35. Find the maximum and minimum values of $f(x,y)=10+x+y$ on the disk $x^{2}+y^{2}\le 9$. Hint: Parametrize the boundary by $x=3\cos t$, $y=3\sin t$, $0\le t\le 2\pi$.

## Hint

The interior critical point is at the center, where $x+y=0$. On the boundary, $x+y=3(\cos t+\sin t)$ has amplitude $3\sqrt2$.

## Solution

$f_x=f_y=1$, so there is no interior critical point, and the extrema lie on the boundary circle $x^{2}+y^{2}=9$. With $x=3\cos t$, $y=3\sin t$,
$$f=10+3\cos t+3\sin t=10+3\sqrt2\,\sin\left(t+\frac{\pi}{4}\right).$$

The **maximum is $10+3\sqrt2$**, at $t=\frac{\pi}{4}$, that is at $\left(\frac{3}{\sqrt2},\frac{3}{\sqrt2}\right)$, and the **minimum is $10-3\sqrt2$**, at $t=\frac{5\pi}{4}$, that is at $\left(-\frac{3}{\sqrt2},-\frac{3}{\sqrt2}\right)$.

This agrees with the Cauchy-Schwarz bound $x+y\le\sqrt2\,\sqrt{x^{2}+y^{2}}=3\sqrt2$.
