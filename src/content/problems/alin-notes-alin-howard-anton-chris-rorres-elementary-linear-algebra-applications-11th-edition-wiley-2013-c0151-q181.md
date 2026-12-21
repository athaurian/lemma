---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

36. Prove: If $\theta$ is the angle between $\mathbf{u}$ and $\mathbf{v}$ and $\mathbf{u}\cdot\mathbf{v} \ne 0$, then $\tan\theta = \dfrac{\lVert\mathbf{u}\times\mathbf{v}\rVert}{\mathbf{u}\cdot\mathbf{v}}$.

## Hint

Use $\lVert\mathbf{u}\times\mathbf{v}\rVert = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\sin\theta$ and $\mathbf{u}\cdot\mathbf{v} = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\cos\theta$.

## Solution

Since $\mathbf{u}\cdot\mathbf{v} \ne 0$, $\cos\theta \ne 0$ and $\theta \ne \pi/2$. Then

$$\tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\sin\theta}{\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\cos\theta} = \frac{\lVert\mathbf{u}\times\mathbf{v}\rVert}{\mathbf{u}\cdot\mathbf{v}}.$$
