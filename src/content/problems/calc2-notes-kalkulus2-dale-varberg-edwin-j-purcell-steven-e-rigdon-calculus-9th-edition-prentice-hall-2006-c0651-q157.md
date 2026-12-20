---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q157"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 157
question_label: "12.9 Exercise 3"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q157.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

3. Find the maximum of $f(x,y)=4x^{2}-4xy+y^{2}$ subject to the constraint $x^{2}+y^{2}=1$.

## Hint

$f=(2x-y)^{2}$. On the unit circle the Cauchy-Schwarz inequality gives $|2x-y|\le\sqrt{5}$.

## Solution

$$f=4x^{2}-4xy+y^{2}=(2x-y)^{2}.$$
By Cauchy-Schwarz, $(2x-y)^{2}\le(2^{2}+(-1)^{2})(x^{2}+y^{2})=5$. Equality holds when $(x,y)$ is parallel to $(2,-1)$, that is
$$(x,y)=\pm\left(\frac{2}{\sqrt5},-\frac{1}{\sqrt5}\right).$$
The maximum is $5$.

(With Lagrange multipliers: $8x-4y=2\lambda x$ and $-4x+2y=2\lambda y$ lead to $(4-\lambda)x=2y$ and $-2x+(1-\lambda)y=0$, whose determinant condition gives $\lambda=0$ or $\lambda=5$, with maximum value $5$.)
