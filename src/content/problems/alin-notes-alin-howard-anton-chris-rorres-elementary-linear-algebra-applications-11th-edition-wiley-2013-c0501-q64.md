---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 21
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
references:
  - kind: example
    label: "Example 2"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 508
    excerpt: |
      $A = \begin{bmatrix} 2 & 6 & 2 \\ -3 & -8 & 0 \\ 4 & 9 & 2 \end{bmatrix}$
has_diagram: false
---

## Problem

Technology utilities vary in how they handle $LU$-decompositions. For example, many utilities perform row interchanges to reduce roundoff error and hence produce $PLU$-decompositions, even when asked for $LU$-decompositions. See what happens when you use your utility to find an $LU$-decomposition of the matrix $A$ in Example 2.

## Hint

Compare the factors your utility returns with the ones in Example 2 and check whether a permutation is reported.

## Solution

This exercise has no single numerical answer, since the result depends on the utility. With a typical computer algebra system (for example Python's SymPy, `A.LUdecomposition()`), the matrix
$$A = \begin{bmatrix} 2 & 6 & 2 \\ -3 & -8 & 0 \\ 4 & 9 & 2 \end{bmatrix}$$
is returned as $L = \begin{bmatrix} 1 & 0 & 0 \\ -3/2 & 1 & 0 \\ 2 & -3 & 1 \end{bmatrix}$ and $U = \begin{bmatrix} 2 & 6 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 7 \end{bmatrix}$, with no row permutation.

These factors differ from Example 2 ($L = \begin{bmatrix} 2 & 0 & 0 \\ -3 & 1 & 0 \\ 4 & -3 & 7 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}$) because $LU$-decompositions are not unique: the diagonal entries can be shifted between $L$ and $U$. Both products equal $A$.

For a matrix that needs a row interchange, such as $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, the same utility cannot produce an $LU$-decomposition and returns $L = I$, $U = I$ together with the permutation that swaps the rows. So a utility's "LU" output may silently be a $PLU$-decomposition, and the reported permutation must be checked.
