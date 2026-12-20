---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 30
question_label: "12.5 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q030.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{u}=(3\mathbf{i}-4\mathbf{j})/5$ and $\mathbf{v}=(4\mathbf{i}+3\mathbf{j})/5$ and suppose that at some point $P$, $D_{\mathbf{u}}f=-6$ and $D_{\mathbf{v}}f=17$.
(a) Find $\nabla f$ at $P$.
(b) Note that $\|\nabla f\|^{2}=(D_{\mathbf{u}}f)^{2}+(D_{\mathbf{v}}f)^{2}$ in part (a). Show that this relation always holds if $\mathbf{u}$ and $\mathbf{v}$ are perpendicular.

## Hint

Write $\nabla f=(f_x,f_y)$ and solve the two linear equations $D_{\mathbf{u}}f=-6$, $D_{\mathbf{v}}f=17$. For (b), expand $\nabla f$ in the orthonormal basis $\{\mathbf{u},\mathbf{v}\}$.

## Solution

(a) Write $\nabla f(P)=(f_x,f_y)$. Then
$$\frac{3f_x-4f_y}{5}=-6 \quad\Longrightarrow\quad 3f_x-4f_y=-30,$$
$$\frac{4f_x+3f_y}{5}=17 \quad\Longrightarrow\quad 4f_x+3f_y=85.$$
Multiplying the first equation by $3$ and the second by $4$ and adding gives $25f_x=250$, so $f_x=10$, and then $3(10)-4f_y=-30$ gives $f_y=15$. Hence
$$\nabla f(P)=10\mathbf{i}+15\mathbf{j}=5(2\mathbf{i}+3\mathbf{j}).$$

(b) Let $\mathbf{u}$ and $\mathbf{v}$ be perpendicular unit vectors. Since they form an orthonormal basis of the plane, every vector $\mathbf{w}$ satisfies
$$\mathbf{w}=(\mathbf{w}\cdot\mathbf{u})\mathbf{u}+(\mathbf{w}\cdot\mathbf{v})\mathbf{v}.$$
Applying this to $\mathbf{w}=\nabla f$ and using Pythagoras for the orthogonal components,
$$\|\nabla f\|^{2}=(\nabla f\cdot\mathbf{u})^{2}+(\nabla f\cdot\mathbf{v})^{2}=(D_{\mathbf{u}}f)^{2}+(D_{\mathbf{v}}f)^{2}.$$
For part (a) this reads $325=10^{2}+15^{2}=36+289$.
