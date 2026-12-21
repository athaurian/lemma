---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q94.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

28. For a positive integer $n > 1$, let $T : M_{nn} \to \mathbb{R}$ be the linear transformation defined by $T(A) = \operatorname{tr}(A)$, where $A$ is an $n \times n$ matrix with real entries. Determine the dimension of $\ker(T)$.

## Hint

The trace is a nonzero linear functional on $M_{nn}$, whose dimension is $n^2$.

## Solution

$\ker(T)$ is the set of $n \times n$ matrices whose diagonal entries sum to zero, a hyperplane in $M_{nn}$. Since $T$ is not the zero functional (for instance $T(I) = n \ne 0$), its rank is $1$. By the rank-nullity theorem,
$$\dim(\ker(T)) = \dim(M_{nn}) - \operatorname{rank}(T) = n^2 - 1.$$
Concretely, a basis is given by all matrices $E_{ij}$ with $i \ne j$ (there are $n^2 - n$ of them) together with $E_{ii} - E_{nn}$ for $i = 1, \ldots, n-1$ (there are $n - 1$ of them), for a total of $n^2 - 1$.
