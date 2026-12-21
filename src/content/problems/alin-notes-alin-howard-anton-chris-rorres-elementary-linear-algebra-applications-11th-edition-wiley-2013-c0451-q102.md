---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q102.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether the linear transformation is one-to-one by finding its kernel and then applying Theorem 8.2.1.

(a) $T : \mathbb{R}^2 \to \mathbb{R}^2$, where $T(x, y) = (y, x)$

(b) $T : \mathbb{R}^2 \to \mathbb{R}^3$, where $T(x, y) = (x, y, x + y)$

(c) $T : \mathbb{R}^3 \to \mathbb{R}^2$, where $T(x, y, z) = (x + y + z, x - y - z)$

## Hint

Solve $T(x) = 0$ for each transformation. By Theorem 8.2.1, $T$ is one-to-one exactly when $\ker(T) = \{0\}$.

## Solution

(a) $T(x, y) = (y, x) = (0, 0)$ gives $y = 0$ and $x = 0$, so $\ker(T) = \{(0,0)\}$. The kernel is trivial, so $T$ is one-to-one.

(b) $T(x, y) = (x, y, x + y) = (0, 0, 0)$ gives $x = 0$ and $y = 0$, so $\ker(T) = \{(0,0)\}$. The kernel is trivial, so $T$ is one-to-one.

(c) $T(x, y, z) = (x + y + z, x - y - z) = (0, 0)$ gives $x + y + z = 0$ and $x - y - z = 0$. Adding the equations yields $2x = 0$, so $x = 0$ and $y + z = 0$. Hence $\ker(T) = \operatorname{span}\{(0, 1, -1)\}$, which is nontrivial, so $T$ is not one-to-one.
