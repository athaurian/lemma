---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q255"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q255.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

Let $W$ be the plane with equation $5x-3y+z=0$.

(a) Find a basis for $W$.

(b) Find the standard matrix for the orthogonal projection onto $W$.

## Hint

Read a normal vector from the equation and find two independent vectors satisfying it. For (b), project onto $W$ by subtracting the projection on the normal line, $P=I-\frac{\mathbf{n}\mathbf{n}^{T}}{\mathbf{n}^{T}\mathbf{n}}$.

## Solution

(a) A normal vector to $W$ is $\mathbf{n}=(5,-3,1)$. Two independent vectors in $W$ are obtained by setting $(y,z)=(5,0)$ and $(y,z)=(0,5)$ and solving for $x$: $5x-15=0$ gives $x=3$, and $5x+5=0$ gives $x=-1$. Thus

$$\mathbf{w}_1=(3,5,0), \qquad \mathbf{w}_2=(-1,0,5)$$

both satisfy $5x-3y+z=0$ and are not scalar multiples, so they form a basis for the plane.

(b) Since $W=\mathbf{n}^{\perp}$ and $\|\mathbf{n}\|^{2}=25+9+1=35$,

$$P=I-\frac{\mathbf{n}\mathbf{n}^{T}}{\mathbf{n}^{T}\mathbf{n}}=\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}-\frac{1}{35}\begin{bmatrix} 25 & -15 & 5 \\ -15 & 9 & -3 \\ 5 & -3 & 1 \end{bmatrix}=\begin{bmatrix} 2/7 & 3/7 & -1/7 \\ 3/7 & 26/35 & 3/35 \\ -1/7 & 3/35 & 34/35 \end{bmatrix}.$$
