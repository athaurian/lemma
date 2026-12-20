---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 222
question_label: "Sample Test Problem 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

Find $\nabla f(1,2,-1)$.
(a) $f(x,y,z)=x^{2}yz^{3}$
(b) $f(x,y,z)=y^{2}\sin xz$

## Hint

Compute the three partial derivatives and substitute $x=1$, $y=2$, $z=-1$. Note $xz=-1$ in (b).

## Solution

(a) $\nabla f=(2xyz^{3},\ x^{2}z^{3},\ 3x^{2}yz^{2})$, so
$$\nabla f(1,2,-1)=(2(2)(-1),\ -1,\ 3(2)(1))=(-4,-1,6).$$

(b) $\nabla f=(y^{2}z\cos xz,\ 2y\sin xz,\ xy^{2}\cos xz)$. At $(1,2,-1)$, $xz=-1$, so
$$\nabla f=(-4\cos 1,\ -4\sin 1,\ 4\cos 1).$$
