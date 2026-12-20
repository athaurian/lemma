---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q182"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 182
question_label: "12.9 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q182.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

28. Find the minimum distance from the origin to the line of intersection of the two planes
$$x+y+z=8\quad\text{and}\quad 2x-y+3z=28.$$

## Hint

Minimize $x^{2}+y^{2}+z^{2}$ subject to both plane equations, using two multipliers $\lambda$ and $\mu$. Equivalently, project the origin onto the line.

## Solution

Minimize $f=x^{2}+y^{2}+z^{2}$ subject to $g_1=x+y+z-8=0$ and $g_2=2x-y+3z-28=0$. With two multipliers:
$$2x=\lambda+2\mu,\qquad 2y=\lambda-\mu,\qquad 2z=\lambda+3\mu.$$
Substituting into the two constraints:
$$\frac{\lambda+2\mu+\lambda-\mu+\lambda+3\mu}{2}=\frac{3\lambda+4\mu}{2}=8,\qquad \frac{2(\lambda+2\mu)-(\lambda-\mu)+3(\lambda+3\mu)}{2}=\frac{4\lambda+14\mu}{2}=28.$$
That is $3\lambda+4\mu=16$ and $2\lambda+7\mu=28$. Solving gives $\mu=4$ and $\lambda=0$, so
$$(x,y,z)=\left(4,\ -2,\ 6\right).
$$
Indeed $4-2+6=8$ and $8+2+18=28$. The minimum distance is
$$d=\sqrt{16+4+36}=\sqrt{56}=2\sqrt{14}.$$
