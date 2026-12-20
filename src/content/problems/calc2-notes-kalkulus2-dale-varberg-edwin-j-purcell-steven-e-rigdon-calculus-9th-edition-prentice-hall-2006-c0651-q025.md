---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q025"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 25
question_label: "12.5 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q025.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

The elevation of a mountain above sea level at $(x,y)$ is $3000e^{-(x^{2}+2y^{2})/100}$ meters. The positive $x$-axis points east and the positive $y$-axis points north. A climber is directly above $(10,10)$. If the climber moves northwest, will she ascend or descend and at what slope?

## Hint

Northwest is the unit vector $(-\mathbf{i}+\mathbf{j})/\sqrt{2}$. The slope in that direction is $D_{\mathbf{u}}f(10,10)=\nabla f(10,10)\cdot\mathbf{u}$.

## Solution

Let $f(x,y)=3000e^{-(x^{2}+2y^{2})/100}$. Then
$$\nabla f=3000e^{-(x^{2}+2y^{2})/100}\left(-\frac{x}{50},\ -\frac{y}{25}\right).$$
At $(10,10)$ the exponential equals $e^{-3}$, so
$$\nabla f(10,10)=e^{-3}(-600,\ -1200).$$
Northwest is $\mathbf{u}=\frac{1}{\sqrt{2}}(-\mathbf{i}+\mathbf{j})$, hence
$$D_{\mathbf{u}}f(10,10)=e^{-3}\cdot\frac{600-1200}{\sqrt{2}}=-300\sqrt{2}\,e^{-3}\approx -21.1.$$
The slope is negative, so the climber descends, at a slope of about $21.1$ meters down per meter moved horizontally.
