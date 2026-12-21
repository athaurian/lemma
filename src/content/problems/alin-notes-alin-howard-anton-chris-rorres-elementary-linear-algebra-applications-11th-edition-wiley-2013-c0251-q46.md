---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 46
question_label: "4.8 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Are there values of $r$ and $s$ for which

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & r - 2 & 2 \\ 0 & s - 1 & r + 2 \\ 0 & 0 & 3 \end{bmatrix}$$

has rank 1? Has rank 2? If so, find those values.

## Hint

The first row $(1, 0, 0)$ and the last row $(0, 0, 3)$ are independent, so the rank is at least 2. For rank 2 all remaining rows must be multiples of these two.

## Solution

The first row $(1, 0, 0)$ and the last row $(0, 0, 3)$ are linearly independent, so the rank is always at least 2. Hence the matrix never has rank 1.

For rank 2, the middle rows must lie in $\operatorname{span}\{(1, 0, 0), (0, 0, 1)\}$, so their second entries must vanish:

$$r - 2 = 0 \quad \text{and} \quad s - 1 = 0,$$

that is, $r = 2$ and $s = 1$. Conversely, with these values the matrix is

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 4 \\ 0 & 0 & 3 \end{bmatrix},$$

which has rank 2.

So the rank is 2 exactly when $r = 2$ and $s = 1$, and the rank is never 1.
