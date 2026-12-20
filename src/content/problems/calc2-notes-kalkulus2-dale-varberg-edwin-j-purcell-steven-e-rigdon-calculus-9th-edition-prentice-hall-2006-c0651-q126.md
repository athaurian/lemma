---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 126
question_label: "12.8 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q126.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

26. Find the minimum distance between the lines having parametric equations $x=t-1$, $y=2t$, $z=t+3$ and $x=3s$, $y=s+2$, $z=2s-1$.

## Hint

Minimize the squared distance between a general point on each line, $|(3s-t+1,\ s-2t+2,\ 2s-t-4)|^{2}$, over $t$ and $s$. Equivalently, the shortest segment is perpendicular to both direction vectors.

## Solution

The direction vectors are $\mathbf{v}_1=(1,2,1)$ and $\mathbf{v}_2=(3,1,2)$. The vector between a point of the first line and a point of the second is
$$\mathbf{d}=(3s-t+1,\ s-2t+2,\ 2s-t-4).$$
At the minimum $\mathbf{d}$ is perpendicular to both directions:
$$\mathbf{d}\cdot\mathbf{v}_1=7s-6t+1=0,\qquad \mathbf{d}\cdot\mathbf{v}_2=14s-7t-3=0.$$
Solving gives $t=1$ and $s=\frac57$. Then
$$\mathbf{d}=\left(\frac{15}{7},\frac57,-\frac{25}{7}\right),\qquad |\mathbf{d}|^{2}=\frac{225+25+625}{49}=\frac{875}{49}=\frac{125}{7}.$$
The minimum distance is $|\mathbf{d}|=\frac{5\sqrt{35}}{7}=\sqrt{\frac{125}{7}}\approx 4.226$.
