---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q171"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 171
question_label: "12.9 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q171.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 37"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 674
    excerpt: "A box is to be made where the material for the sides and the lid cost \\$0.25 per square foot and the cost for the bottom is \\$0.40 per square foot. Find the dimensions of a box with volume $2$ cubic feet that has minimum cost."
has_diagram: false
---

## Problem

In Problems 13-20, use the method of Lagrange multipliers to solve these problems from Section 12.8.

17. Problem 37

## Hint

This is Problem 37 of Section 12.8: a box of volume 2 with sides and lid at \$0.25 per square foot and bottom at \$0.40 per square foot. Minimize $0.65ab+0.5h(a+b)$ subject to $abh=2$.

## Solution

With base $a$ by $b$ and height $h$, the cost is
$$C=0.40ab+0.25(ab+2ah+2bh)=0.65ab+0.5h(a+b),\qquad abh=2.$$
From $\nabla C=\lambda\nabla(abh)$:
$$0.65b+0.5h=\lambda bh,\qquad 0.65a+0.5h=\lambda ah,\qquad 0.5(a+b)=\lambda ab.$$
The first two equations give $a=b=s$. Then
$$0.65s+0.5h=\lambda sh,\qquad s=\lambda s^{2}\ \Longrightarrow\ \lambda=\frac1s,$$
so $0.65s+0.5h=h$, that is $h=1.3s$. With $s^{2}h=2$:
$$1.3s^{3}=2\ \Longrightarrow\ s=\left(\frac{20}{13}\right)^{1/3}\approx 1.1544,\qquad h=1.3s\approx 1.5007.$$

The minimum cost is $C=3\left(\frac{13}{20}\right)^{1/3}\approx 2.599$ dollars.
