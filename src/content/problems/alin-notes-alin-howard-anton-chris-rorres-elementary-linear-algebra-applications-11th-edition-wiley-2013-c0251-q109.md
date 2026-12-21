---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 109
question_label: "4.10 Exercise 3"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q109.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 291 / book p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, determine whether the operators $T_1$ and $T_2$ commute, that is, whether $T_1 \circ T_2 = T_2 \circ T_1$.

3. $T_1: \mathbb{R}^3 \to \mathbb{R}^3$ is a dilation with factor $k$, and $T_2: \mathbb{R}^3 \to \mathbb{R}^3$ is a contraction with factor $1/k$.

## Hint

Both standard matrices are scalar multiples of the identity.

## Solution

The standard matrices are $A_1 = kI_3$ and $A_2 = \tfrac{1}{k}I_3$. Scalar multiples of the identity commute:

$$A_1A_2 = k \cdot \tfrac{1}{k} I_3 = I_3 = \tfrac{1}{k} \cdot k I_3 = A_2A_1.$$

So $T_1$ and $T_2$ commute (indeed $T_2$ is the inverse of $T_1$).
