---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q103.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether the linear transformation is one-to-one by finding its kernel and then applying Theorem 8.2.1.

(a) $T : \mathbb{R}^2 \to \mathbb{R}^3$, where $T(x, y) = (x - y, y - x, 2x - 2y)$

(b) $T : \mathbb{R}^2 \to \mathbb{R}^2$, where $T(x, y) = (0, 2x + 3y)$

(c) $T : \mathbb{R}^2 \to \mathbb{R}^2$, where $T(x, y) = (x + y, x - y)$

## Hint

Set each component of $T(x, y)$ equal to zero and solve the resulting system. By Theorem 8.2.1, $T$ is one-to-one exactly when $\ker(T) = \{0\}$.

## Solution

(a) The equations $x - y = 0$, $y - x = 0$, $2x - 2y = 0$ all reduce to $x = y$. Thus $\ker(T) = \operatorname{span}\{(1, 1)\}$, which is nontrivial, so $T$ is not one-to-one.

(b) $T(x, y) = (0, 2x + 3y) = (0, 0)$ requires $2x + 3y = 0$, so $\ker(T) = \operatorname{span}\{(3, -2)\}$, which is nontrivial, and $T$ is not one-to-one.

(c) $T(x, y) = (x + y, x - y) = (0, 0)$ gives $x + y = 0$ and $x - y = 0$, hence $x = y = 0$. Thus $\ker(T) = \{(0,0)\}$ and $T$ is one-to-one.
