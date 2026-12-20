---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q163"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 163
question_label: "12.9 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q163.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

9. The material for the bottom of a rectangular box costs three times as much per square foot as the material for the sides and top. Find the greatest volume that such a box can have if the total amount of money available for material is \$12 and the material for the bottom costs \$0.60 per square foot.

## Hint

The sides and top cost \$0.20 per square foot. With base $a$ by $b$ and height $h$, the cost is $0.8ab+0.4h(a+b)=12$ and you maximize $V=abh$.

## Solution

The bottom costs \$0.60 per square foot, so the sides and top cost \$0.20 per square foot. With base $a$ by $b$ and height $h$:
$$\text{cost}=0.60ab+0.20(ab+2ah+2bh)=0.8ab+0.4h(a+b)=12.$$
Maximize $V=abh$ subject to $g=0.8ab+0.4h(a+b)-12=0$. From $\nabla V=\lambda\nabla g$:
$$bh=\lambda(0.8b+0.4h),\qquad ah=\lambda(0.8a+0.4h),\qquad ab=\lambda(0.4a+0.4b).$$
The first two give $a=b=s$. Then
$$sh=\lambda(0.8s+0.4h),\qquad s^{2}=\lambda(0.8s),$$
so $\lambda=1.25s$ and
$$sh=1.25s(0.8s+0.4h)=s^{2}+0.5sh\ \Longrightarrow\ h=2s.$$
The cost constraint gives $0.8s^{2}+0.4(2s)(2s)=0.8s^{2}+1.6s^{2}=2.4s^{2}=12$, so $s^{2}=5$, $s=\sqrt5$ and $h=2\sqrt5$.

The greatest volume is
$$V=5\cdot 2\sqrt5=10\sqrt5\approx 22.36.$$
