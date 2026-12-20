---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q238"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 238
question_label: "Sample Test Problem 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q238.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

Use Lagrange multipliers to find the dimensions of the right circular cylinder with maximum volume if its surface area is $24\pi$.

## Hint

Maximize $V=\pi r^{2}h$ subject to $2\pi r^{2}+2\pi rh=24\pi$, that is $r^{2}+rh=12$.

## Solution

Maximize $V=\pi r^{2}h$ subject to $g=r^{2}+rh-12=0$. The Lagrange equations are
$$\pi(2rh)=\lambda(2r+h),\qquad \pi r^{2}=\lambda r,\qquad r^{2}+rh=12.$$
The second equation gives $\lambda=\pi r$. Substituting in the first, $2\pi rh=\pi r(2r+h)$, so $2rh=2r^{2}+rh$, that is $rh=2r^{2}$, hence $h=2r$. Then the constraint gives $r^{2}+2r^{2}=12$, so $r=2$ and $h=4$.

The maximum volume is $V=\pi(2)^{2}(4)=16\pi$. The dimensions are radius $2$ and height $4$.
