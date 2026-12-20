---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q240"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 33
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) If $A$ is a $2\times3$ matrix, then the domain of the transformation $T_A$ is $R^2$.

(b) If $A$ is an $m\times n$ matrix, then the codomain of the transformation $T_A$ is $R^n$.

(c) There is at least one linear transformation $T:R^n\to R^m$ for which $T(2\mathbf{x})=4T(\mathbf{x})$ for some vector $\mathbf{x}$ in $R^n$.

(d) There are linear transformations from $R^n$ to $R^m$ that are not matrix transformations.

(e) If $T_A:R^n\to R^n$ and if $T_A(\mathbf{x})=\mathbf{0}$ for every vector $\mathbf{x}$ in $R^n$, then $A$ is the $n\times n$ zero matrix.

(f) There is only one matrix transformation $T:R^n\to R^m$ such that $T(-\mathbf{x})=-T(\mathbf{x})$ for every vector $\mathbf{x}$ in $R^n$.

(g) If $\mathbf{b}$ is a nonzero vector in $R^n$, then $T(\mathbf{x})=\mathbf{x}+\mathbf{b}$ is a matrix operator on $R^n$.

## Hint

Use Theorem 1.8.2 and 1.8.3, and remember that $T_A$ maps $R^n$ to $R^m$ when $A$ is $m\times n$.

## Solution

(a) False. The domain is $R^3$, because the domain of $T_A$ is $R^n$ where $n$ is the number of columns of $A$.

(b) False. The codomain is $R^m$, since $A$ has $m$ rows.

(c) True. Take $\mathbf{x}=\mathbf{0}$: $T(\mathbf{0})=\mathbf{0}=4T(\mathbf{0})$ for every linear $T$.

(d) False. Every linear transformation from $R^n$ to $R^m$ is a matrix transformation (Theorem 1.8.3).

(e) True. The $j$th column of $A$ is $T_A(\mathbf{e}_j)=\mathbf{0}$, so $A$ is the zero matrix (Theorem 1.8.4).

(f) False. Every matrix transformation $T_A$ satisfies $T_A(-\mathbf{x})=-T_A(\mathbf{x})$, so there are as many such transformations as $m\times n$ matrices.

(g) False. $T(\mathbf{0})=\mathbf{b}\neq\mathbf{0}$, so $T$ is not linear (and not a matrix operator).
