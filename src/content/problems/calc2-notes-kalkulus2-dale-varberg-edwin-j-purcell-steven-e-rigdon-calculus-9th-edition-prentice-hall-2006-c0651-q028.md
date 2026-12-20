---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q028"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 28
question_label: "12.5 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q028.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

The point $P(1,1,-10)$ is on the surface $z=-10\sqrt{|xy|}$ (see Figure 1 of Section 12.4). Starting at $P$, in what direction $\mathbf{u}=u_{1}\mathbf{i}+u_{2}\mathbf{j}$ should one move in each case?
(a) To climb most rapidly.
(b) To stay at the same level.
(c) To climb at slope $1$.

## Hint

Near $(1,1)$, $|xy|=xy$ and $\nabla z=\left(-5\sqrt{y/x},\ -5\sqrt{x/y}\right)=(-5,-5)$. A direction $\mathbf{u}$ changes height at rate $\nabla z\cdot\mathbf{u}$.

## Solution

Near $P(1,1)$, $z=-10\sqrt{xy}$, so
$$\frac{\partial z}{\partial x}=-5\sqrt{\frac{y}{x}}=-5,\qquad \frac{\partial z}{\partial y}=-5\sqrt{\frac{x}{y}}=-5,$$
and $\nabla z(1,1)=(-5,-5)$.

(a) Climb most rapidly in the direction of the gradient:
$$\mathbf{u}=\frac{-\mathbf{i}-\mathbf{j}}{\sqrt{2}}.$$

(b) To stay at the same level, move perpendicular to the gradient:
$$\mathbf{u}=\frac{\mathbf{i}-\mathbf{j}}{\sqrt{2}}\quad\text{or}\quad\frac{-\mathbf{i}+\mathbf{j}}{\sqrt{2}}.$$

(c) Slope $1$ means $\nabla z\cdot\mathbf{u}=1$, that is, $-5(u_{1}+u_{2})=1$, with $u_{1}^{2}+u_{2}^{2}=1$. Then $u_{1}+u_{2}=-\frac{1}{5}$ and $u_{1}u_{2}=-\frac{12}{25}$, so $u_{1},u_{2}$ are the roots of $w^{2}+\frac{1}{5}w-\frac{12}{25}=0$, namely $\frac{3}{5}$ and $-\frac{4}{5}$. Thus
$$\mathbf{u}=\frac{3}{5}\mathbf{i}-\frac{4}{5}\mathbf{j}\quad\text{or}\quad\mathbf{u}=-\frac{4}{5}\mathbf{i}+\frac{3}{5}\mathbf{j}.$$
