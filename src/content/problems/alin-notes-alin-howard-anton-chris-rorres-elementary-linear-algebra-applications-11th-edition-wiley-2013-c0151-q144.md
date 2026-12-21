---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 30
question_label: "TF"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","False","True","True","False","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 186 / book p. 172)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(f) determine whether the statement is true or false, and justify your answer.

(a) The vector equation of a line can be determined from any point lying on the line and a nonzero vector parallel to the line.

(b) The vector equation of a plane can be determined from any point lying in the plane and a nonzero vector parallel to the plane.

(c) The points lying on a line through the origin in $\mathbb{R}^2$ or $\mathbb{R}^3$ are all scalar multiples of any nonzero vector on the line.

(d) All solution vectors of the linear system $A\mathbf{x} = \mathbf{b}$ are orthogonal to the row vectors of the matrix $A$ if and only if $\mathbf{b} = \mathbf{0}$.

(e) The general solution of the nonhomogeneous linear system $A\mathbf{x} = \mathbf{b}$ can be obtained by adding $\mathbf{b}$ to the general solution of the homogeneous linear system $A\mathbf{x} = \mathbf{0}$.

(f) If $\mathbf{x}_1$ and $\mathbf{x}_2$ are two solutions of the nonhomogeneous linear system $A\mathbf{x} = \mathbf{b}$, then $\mathbf{x}_1 - \mathbf{x}_2$ is a solution of the corresponding homogeneous linear system.

## Hint

Recall that $A\mathbf{x}$ is the vector of dot products of $\mathbf{x}$ with the rows of $A$, and that the general solution of $A\mathbf{x} = \mathbf{b}$ is a particular solution plus the nullspace.

## Solution

(a) True. Any point on the line together with any nonzero parallel vector determines the same line $\mathbf{x} = \mathbf{x}_0 + t\mathbf{v}$.

(b) False. A plane needs two noncollinear direction vectors (or one normal vector); one nonzero vector only determines a line of possible directions.

(c) True. A line through the origin is the set $\{t\mathbf{v} : t \in \mathbb{R}\}$ for any nonzero vector $\mathbf{v}$ on it.

(d) True (for consistent systems). Orthogonality to every row means $A\mathbf{x} = \mathbf{0}$, so a solution $\mathbf{x}$ of $A\mathbf{x} = \mathbf{b}$ is orthogonal to the rows exactly when $\mathbf{b} = \mathbf{0}$.

(e) False. One adds a particular solution of $A\mathbf{x} = \mathbf{b}$, not $\mathbf{b}$ itself (Theorem 3.4.4).

(f) True. $A(\mathbf{x}_1 - \mathbf{x}_2) = A\mathbf{x}_1 - A\mathbf{x}_2 = \mathbf{b} - \mathbf{b} = \mathbf{0}$.
