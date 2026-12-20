---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q023"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 23
question_label: "12.5 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q023.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

The elevation of a mountain above sea level at the point $(x,y)$ is $f(x,y)$. A mountain climber at $\mathbf{p}$ notes that the slope in the easterly direction is $-\frac{1}{2}$ and the slope in the northerly direction is $-\frac{1}{4}$. In what direction should he move for fastest descent?

## Hint

The slopes are the partial derivatives: $f_x=-\frac{1}{2}$ and $f_y=-\frac{1}{4}$. Fastest descent is the direction $-\nabla f$.

## Solution

With $x$ east and $y$ north, the given slopes give $f_x(\mathbf{p})=-\frac{1}{2}$ and $f_y(\mathbf{p})=-\frac{1}{4}$, so
$$\nabla f(\mathbf{p})=-\frac{1}{2}\mathbf{i}-\frac{1}{4}\mathbf{j}.$$
Fastest descent is opposite to the gradient:
$$-\nabla f(\mathbf{p})=\frac{1}{2}\mathbf{i}+\frac{1}{4}\mathbf{j}.$$
Normalizing, the climber should move in the direction
$$\mathbf{u}=\frac{2}{\sqrt{5}}\mathbf{i}+\frac{1}{\sqrt{5}}\mathbf{j},$$
that is, mostly east and somewhat north, descending steeply.
