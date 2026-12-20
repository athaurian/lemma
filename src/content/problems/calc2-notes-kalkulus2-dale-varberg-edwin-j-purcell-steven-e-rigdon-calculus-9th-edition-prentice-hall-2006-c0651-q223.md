---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q223"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 223
question_label: "Sample Test Problem 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q223.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

Find the directional derivative of $f(x,y)=\tan^{-1}(3xy)$. What is its value at the point $(4,2)$ in the direction $\mathbf{u}=(\sqrt{3}/2)\mathbf{i}-(1/2)\mathbf{j}$?

## Hint

$\nabla f=\left(\frac{3y}{1+9x^{2}y^{2}},\frac{3x}{1+9x^{2}y^{2}}\right)$, and $1+9x^{2}y^{2}=577$ at $(4,2)$.

## Solution

$$\nabla f=\left(\frac{3y}{1+9x^{2}y^{2}},\ \frac{3x}{1+9x^{2}y^{2}}\right),$$
so at $(4,2)$, where $9x^{2}y^{2}=576$,
$$\nabla f(4,2)=\left(\frac{6}{577},\ \frac{12}{577}\right).$$
Thus
$$D_{\mathbf{u}}f(4,2)=\frac{6}{577}\cdot\frac{\sqrt{3}}{2}+\frac{12}{577}\cdot\left(-\frac{1}{2}\right)=\frac{3\sqrt{3}-6}{577}.$$
