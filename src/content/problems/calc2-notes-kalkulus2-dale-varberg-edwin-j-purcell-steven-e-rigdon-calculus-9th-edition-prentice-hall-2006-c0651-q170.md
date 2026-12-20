---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q170"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 170
question_label: "12.9 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q170.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 24"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 673
    excerpt: "Find the minimum distance between the point $(1,2,0)$ and the quadric cone $z^{2}=x^{2}+y^{2}$."
has_diagram: false
---

## Problem

In Problems 13-20, use the method of Lagrange multipliers to solve these problems from Section 12.8.

16. Problem 24

## Hint

This is Problem 24 of Section 12.8: minimize the distance from $(1,2,0)$ to the cone $z^{2}=x^{2}+y^{2}$. Use the constraint $x^{2}+y^{2}-z^{2}=0$. The $z$-equation forces $\lambda=-1$ since $z\ne 0$ at the minimum.

## Solution

Minimize $f=(x-1)^{2}+(y-2)^{2}+z^{2}$ subject to $g=x^{2}+y^{2}-z^{2}=0$. Lagrange's equations:
$$2(x-1)=2\lambda x,\qquad 2(y-2)=2\lambda y,\qquad 2z=-2\lambda z.$$
Because $z\ne 0$ at the minimum (the cone's nearest point is not the vertex), the last equation gives $\lambda=-1$. Then
$$x-1=-x\ \Longrightarrow\ x=\frac12,\qquad y-2=-y\ \Longrightarrow\ y=1,$$
and $z^{2}=\frac14+1=\frac54$, so $z=\pm\frac{\sqrt5}{2}$.

The minimum distance is
$$d^{2}=\left(\frac12-1\right)^{2}+(1-2)^{2}+\frac54=\frac14+1+\frac54=\frac52,\qquad d=\frac{\sqrt{10}}{2}.$$
