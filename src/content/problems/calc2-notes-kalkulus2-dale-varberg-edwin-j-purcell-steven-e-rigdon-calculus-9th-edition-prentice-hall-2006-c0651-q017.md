---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q017"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 17
question_label: "12.5 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q017.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Find the directional derivative of $f(x,y,z)=xy+z^{2}$ at $(1,1,1)$ in the direction toward $(5,-3,3)$.

## Hint

The direction vector is $(5,-3,3)-(1,1,1)$, normalized.

## Solution

The direction from $(1,1,1)$ toward $(5,-3,3)$ is $\mathbf{d}=(4,-4,2)$, with $|\mathbf{d}|=6$, so
$$\mathbf{u}=\frac{1}{6}(4,-4,2)=\left(\frac{2}{3},-\frac{2}{3},\frac{1}{3}\right).$$
Since $\nabla f=(y,x,2z)$, at $(1,1,1)$ we get $\nabla f=(1,1,2)$. Therefore
$$D_{\mathbf{u}}f(1,1,1)=1\cdot\frac{2}{3}+1\cdot\left(-\frac{2}{3}\right)+2\cdot\frac{1}{3}=\frac{2}{3}.$$
