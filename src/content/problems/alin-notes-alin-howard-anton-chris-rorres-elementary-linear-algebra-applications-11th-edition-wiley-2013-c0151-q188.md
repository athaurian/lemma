---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 52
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
correct_choice: ["True","True","False","True","False","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(f) determine whether the statement is true or false, and justify your answer.

(a) The cross product of two nonzero vectors $\mathbf{u}$ and $\mathbf{v}$ is a nonzero vector if and only if $\mathbf{u}$ and $\mathbf{v}$ are not parallel.

(b) A normal vector to a plane can be obtained by taking the cross product of two nonzero and noncollinear vectors lying in the plane.

(c) The scalar triple product of $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ determines a vector whose length is equal to the volume of the parallelepiped determined by $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$.

(d) If $\mathbf{u}$ and $\mathbf{v}$ are vectors in 3-space, then $\lVert\mathbf{v}\times\mathbf{u}\rVert$ is equal to the area of the parallelogram determined by $\mathbf{u}$ and $\mathbf{v}$.

(e) For all vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in 3-space, the vectors $(\mathbf{u}\times\mathbf{v})\times\mathbf{w}$ and $\mathbf{u}\times(\mathbf{v}\times\mathbf{w})$ are the same.

(f) If $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ are vectors in $\mathbb{R}^3$, where $\mathbf{u}$ is nonzero and $\mathbf{u}\times\mathbf{v} = \mathbf{u}\times\mathbf{w}$, then $\mathbf{v} = \mathbf{w}$.

## Hint

Use $\lVert\mathbf{u}\times\mathbf{v}\rVert = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\sin\theta$ and remember that the cross product is not associative.

## Solution

(a) True. For nonzero $\mathbf{u}$, $\mathbf{v}$, $\lVert\mathbf{u}\times\mathbf{v}\rVert = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\sin\theta$ is nonzero exactly when $\sin\theta \ne 0$, that is, when the vectors are not parallel.

(b) True. The cross product of two noncollinear vectors in the plane is orthogonal to both, hence normal to the plane.

(c) False. The scalar triple product is a scalar, not a vector; its absolute value equals the volume of the parallelepiped.

(d) True. $\lVert\mathbf{v}\times\mathbf{u}\rVert = \lVert\mathbf{u}\times\mathbf{v}\rVert$, the area of the parallelogram.

(e) False. The cross product is not associative: $\mathbf{i}\times(\mathbf{j}\times\mathbf{j}) = \mathbf{0}$ but $(\mathbf{i}\times\mathbf{j})\times\mathbf{j} = \mathbf{k}\times\mathbf{j} = -\mathbf{i}$.

(f) False. $\mathbf{u}\times(\mathbf{v} - \mathbf{w}) = \mathbf{0}$ only forces $\mathbf{v} - \mathbf{w}$ to be parallel to $\mathbf{u}$; for example $\mathbf{u} = (1, 0, 0)$, $\mathbf{v} = (0, 1, 0)$, $\mathbf{w} = (0, 1, 1)$ give $\mathbf{u}\times\mathbf{v} = \mathbf{u}\times\mathbf{w} = (0, 0, 1)$ but $\mathbf{v} \ne \mathbf{w}$.
