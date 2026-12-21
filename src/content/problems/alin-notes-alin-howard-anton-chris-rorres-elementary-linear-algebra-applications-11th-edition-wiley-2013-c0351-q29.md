---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that if $D$ is a diagonal matrix with nonnegative entries on the main diagonal, then there is a matrix $S$ such that $S^2 = D$.

(b) Show that if $A$ is a diagonalizable matrix with nonnegative eigenvalues, then there is a matrix $S$ such that $S^2 = A$.

(c) Find a matrix $S$ such that $S^2 = A$, given that
$$A = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 4 & 5 \\ 0 & 0 & 9 \end{bmatrix}.$$

## Hint

For a diagonal matrix take entrywise square roots, and for part (b) put the square root between $P$ and $P^{-1}$. For part (c) look for an upper triangular $S$.

## Solution

(a) Let $D = \operatorname{diag}(d_1, \ldots, d_n)$ with $d_i \ge 0$. Take
$$S = \operatorname{diag}\left(\sqrt{d_1}, \ldots, \sqrt{d_n}\right).$$
Then $S^2 = \operatorname{diag}(d_1, \ldots, d_n) = D$.

(b) Since $A$ is diagonalizable, $A = PDP^{-1}$ with $D$ diagonal whose diagonal entries are the eigenvalues of $A$, all nonnegative. By part (a) choose $\sqrt{D}$ with $(\sqrt{D})^2 = D$ and set
$$S = P\sqrt{D}P^{-1}.$$
Then
$$S^2 = P\sqrt{D}P^{-1}\,P\sqrt{D}P^{-1} = P(\sqrt{D})^2P^{-1} = PDP^{-1} = A.$$

(c) The diagonal entries of $A$ are $1, 4, 9$, so look for an upper triangular $S$ with diagonal entries $1, 2, 3$:
$$S = \begin{bmatrix} 1 & x & z \\ 0 & 2 & y \\ 0 & 0 & 3 \end{bmatrix}.$$
Then
$$S^2 = \begin{bmatrix} 1 & 3x & 4z + xy \\ 0 & 4 & 5y \\ 0 & 0 & 9 \end{bmatrix}.$$
Comparing with $A$ gives $3x = 3$, $5y = 5$, and $4z + xy = 1$, so $x = 1$, $y = 1$, $z = 0$. Hence
$$S = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 3 \end{bmatrix},$$
and indeed $S^2 = A$.
