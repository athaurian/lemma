---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q098"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 98
question_label: "12.7 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q098.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

28. Find and simplify the equation of the tangent plane at $(x_{0},y_{0},z_{0})$ to the surface $\sqrt{x}+\sqrt{y}+\sqrt{z}=a$. Then show that the sum of the intercepts of this plane with the coordinate axes is $a^{2}$.

## Hint

Differentiate $\sqrt{x}+\sqrt{y}+\sqrt{z}=a$ implicitly, and use $\sqrt{x_{0}}+\sqrt{y_{0}}+\sqrt{z_{0}}=a$.

## Solution

At $(x_{0},y_{0},z_{0})$ on the surface,
$$\frac{1}{2\sqrt{x_{0}}}(x-x_{0})+\frac{1}{2\sqrt{y_{0}}}(y-y_{0})+\frac{1}{2\sqrt{z_{0}}}(z-z_{0})=0.$$
Multiplying by 2 and moving the constant terms to the right,
$$\frac{x}{\sqrt{x_{0}}}+\frac{y}{\sqrt{y_{0}}}+\frac{z}{\sqrt{z_{0}}}=\sqrt{x_{0}}+\sqrt{y_{0}}+\sqrt{z_{0}}=a.$$
So the tangent plane is
$$\frac{x}{\sqrt{x_{0}}}+\frac{y}{\sqrt{y_{0}}}+\frac{z}{\sqrt{z_{0}}}=a.$$
Its intercepts with the axes are $a\sqrt{x_{0}}$, $a\sqrt{y_{0}}$, and $a\sqrt{z_{0}}$, whose sum is
$$a\left(\sqrt{x_{0}}+\sqrt{y_{0}}+\sqrt{z_{0}}\right)=a\cdot a=a^{2}.$$