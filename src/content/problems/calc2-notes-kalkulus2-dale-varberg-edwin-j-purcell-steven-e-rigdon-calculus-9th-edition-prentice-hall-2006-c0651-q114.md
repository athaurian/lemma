---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 114
question_label: "12.8 Exercise 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q114.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-14, find the global maximum value and global minimum value of $f$ on $S$ and indicate where each occurs.

14. $f(x,y)=x^{2}-6x+y^{2}-8y+7$;

$S=\{(x,y):x^{2}+y^{2}\le 1\}$

## Hint

Complete the squares: $f=(x-3)^{2}+(y-4)^{2}-18$. On the disk the extreme points lie on the boundary in the direction of $(3,4)$ and opposite to it.

## Solution

$$f=(x-3)^{2}+(y-4)^{2}-18.$$
The gradient vanishes at $(3,4)$, which is outside $S$, so the extrema lie on the boundary $x^{2}+y^{2}=1$. There $(x-3)^{2}+(y-4)^{2}$ is the squared distance from $(3,4)$ to $(x,y)$, and $\sqrt{3^{2}+4^{2}}=5$ is the distance from $(3,4)$ to the origin. The distance is smallest at the boundary point closest to $(3,4)$, namely $\left(\frac35,\frac45\right)$, and largest at the opposite point $\left(-\frac35,-\frac45\right)$.

At $\left(\frac35,\frac45\right)$:
$$f=\left(\frac35-3\right)^{2}+\left(\frac45-4\right)^{2}-18=\frac{144}{25}+\frac{256}{25}-18=16-18=-2.$$
At $\left(-\frac35,-\frac45\right)$:
$$f=\left(-\frac35-3\right)^{2}+\left(-\frac45-4\right)^{2}-18=\frac{324}{25}+\frac{576}{25}-18=36-18=18.$$

The **global maximum is $18$** at $\left(-\frac35,-\frac45\right)$ and the **global minimum is $-2$** at $\left(\frac35,\frac45\right)$.
