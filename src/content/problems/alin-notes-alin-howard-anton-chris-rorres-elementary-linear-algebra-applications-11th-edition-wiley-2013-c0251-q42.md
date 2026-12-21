---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 42
question_label: "4.8 Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q42.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
references:
  - kind: "problem"
    label: "Exercise 10"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q41"
has_diagram: false
has_illegible: false
---

## Problem

(a) Find an equation relating $\operatorname{nullity}(A)$ and $\operatorname{nullity}(A^T)$ for the matrix in Exercise 10.

(b) Find an equation relating $\operatorname{nullity}(A)$ and $\operatorname{nullity}(A^T)$ for a general $m \times n$ matrix.

## Hint

Use $\operatorname{rank}(A) = \operatorname{rank}(A^T)$ together with rank-nullity in both dimensions.

## Solution

**(a)** For $A = \begin{bmatrix} 1 & 2 & 4 & 0 \\ -3 & 1 & 5 & 2 \\ -2 & 3 & 9 & 2 \end{bmatrix}$ we have $m = 3$, $n = 4$, and $\operatorname{rank}(A) = 2$. Hence $\operatorname{nullity}(A) = 4 - 2 = 2$ and $\operatorname{nullity}(A^T) = 3 - 2 = 1$, so

$$\operatorname{nullity}(A) = \operatorname{nullity}(A^T) + 1 = \operatorname{nullity}(A^T) + n - m.$$

**(b)** In general, for an $m \times n$ matrix $A$,

$$\operatorname{nullity}(A) - \operatorname{nullity}(A^T) = (n - \operatorname{rank}(A)) - (m - \operatorname{rank}(A^T)) = n - m,$$

since $\operatorname{rank}(A) = \operatorname{rank}(A^T)$. Equivalently $\operatorname{nullity}(A) = \operatorname{nullity}(A^T) + n - m$.
