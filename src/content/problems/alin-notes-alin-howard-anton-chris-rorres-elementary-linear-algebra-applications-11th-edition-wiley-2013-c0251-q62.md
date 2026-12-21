---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 62
question_label: "4.8 Exercise 31"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Theorem 4.8.3 to prove Theorem 4.8.4.

Theorem 4.8.3: If $A$ is an $m \times n$ matrix, then (a) $\operatorname{rank}(A)$ equals the number of leading variables in the general solution of $A\mathbf{x} = \mathbf{0}$, and (b) $\operatorname{nullity}(A)$ equals the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$.

Theorem 4.8.4: If $A\mathbf{x} = \mathbf{b}$ is a consistent linear system of $m$ equations in $n$ unknowns, and if $A$ has rank $r$, then the general solution of the system contains $n - r$ parameters.

## Hint

A consistent system's general solution is a particular solution plus the general solution of $A\mathbf{x} = \mathbf{0}$, which contributes exactly the parameters.

## Solution

Suppose $A\mathbf{x} = \mathbf{b}$ is consistent and $A$ is $m \times n$ with rank $r$. Its general solution is $\mathbf{x} = \mathbf{x}_0 + \mathbf{x}_h$, where $\mathbf{x}_0$ is one particular solution and $\mathbf{x}_h$ runs through the general solution of $A\mathbf{x} = \mathbf{0}$.

The parameters in $\mathbf{x}$ are exactly the parameters in $\mathbf{x}_h$. By Theorem 4.8.3(b), that number is $\operatorname{nullity}(A)$, and by rank-nullity,

$$\operatorname{nullity}(A) = n - \operatorname{rank}(A) = n - r.$$

Hence the general solution contains $n - r$ parameters. $\blacksquare$
