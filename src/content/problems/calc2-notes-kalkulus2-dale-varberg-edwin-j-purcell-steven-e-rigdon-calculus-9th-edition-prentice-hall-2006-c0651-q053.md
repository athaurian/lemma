---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q053"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 53
question_label: "12.6 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q053.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

17. The part of a tree normally sawed into lumber is the trunk, a solid shaped approximately like a right circular cylinder. If the radius of the trunk of a certain tree is growing $\frac{1}{2}$ inch per year and the height is increasing 8 inches per year, how fast is the volume increasing when the radius is 20 inches and the height is 400 inches? Express your answer in board feet per year (1 board foot = 1 inch by 12 inches by 12 inches).

## Hint

The volume is $V=\pi r^{2}h$. Differentiate with respect to $t$, then convert cubic inches to board feet.

## Solution

For a cylinder $V=\pi r^{2}h$, so
$$\frac{dV}{dt}=\pi\left(2rh\frac{dr}{dt}+r^{2}\frac{dh}{dt}\right).$$
With $r=20$, $h=400$, $dr/dt=1/2$, and $dh/dt=8$,
$$\frac{dV}{dt}=\pi\left(2(20)(400)\cdot\frac12+20^{2}\cdot 8\right)=\pi(8000+3200)=11200\pi\ \text{in}^{3}/\text{yr}.$$
Since 1 board foot $=1\cdot 12\cdot 12=144$ in$^{3}$,
$$\frac{dV}{dt}=\frac{11200\pi}{144}=\frac{700\pi}{9}\approx 244.3\ \text{board feet per year}.$$