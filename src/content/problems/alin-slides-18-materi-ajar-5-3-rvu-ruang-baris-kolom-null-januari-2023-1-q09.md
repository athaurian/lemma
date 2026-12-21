---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 9
question_label: "Post-test"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Ten true/false items with reasons, grouped as one post-test problem."
  - "Item 2 is printed without a terminal period on the slide; a period is added for consistent punctuation."
  - "The slide prints no answers, so every answer is derived and justified in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Post-test

Tentukan pernyataan berikut benar/salah. Jelaskan alasannya.

1. Ruang vektor berdimensi tak hingga jika kardinalitasnya tak hingga.
2. $R^2$ adalah subruang dari $R^3$.
3. Jika dimensi $V$ adalah $n$ dan $S$ adalah himpunan yang merentang $V$ maka $S$ adalah basis $V$.
4. $V$ ruang vektor berdimensi $n$, $S$ adalah himpunan bagian dari $V$ yang terdiri dari $n+1$ vektor, maka $S$ memuat basis dari $V$.
5. Spl $Ax=b$ konsisten jika dan hanya jika $b$ adalah vektor dalam ruang kolom $A$.
6. Elemen nol pada ruang vektor adalah tunggal.
7. Negatif dari elemen adalah tunggal.
8. Himpunan semua vektor pada sumbu-$x$ merupakan subruang dari $R^2$.
9. Setiap ruang vektor adalah subruang.
10. Himpunan semua vektor pada garis $y=x$ membentuk subruang dari $R^2$.

## Hint

Test each statement against a definition or a small example. A single counterexample is enough to refute a universal claim, and a short axiom argument proves a uniqueness claim.

## Solution

1. **Salah.** Dimension is the cardinality of a basis, not of the vector space. For example, $\mathbb{R}^2$ has infinitely many elements but dimension $2$. The vector space of all polynomials has a countably infinite basis and is infinite-dimensional.
2. **Salah sebagaimana ditulis.** $R^2=\{(x,y)\}$ is not a subset of $R^3=\{(x,y,z)\}$, because a pair is not a triple. What is true is that $\{(x,y,0):x,y\in\mathbb{R}\}$ is a subspace of $R^3$ isomorphic to $R^2$.
3. **Salah.** A spanning set need not be linearly independent. For $V=R^2$ take $S=\{(1,0),(0,1),(1,1)\}$. It spans $R^2$ but is dependent, so it is not a basis. $S$ is a basis exactly when it spans and is independent.
4. **Salah.** Any $n+1$ vectors in an $n$-dimensional space are dependent, but $S$ need not contain $n$ independent vectors. In $V=R^2$ take $S=\{(1,0),(2,0),(3,0)\}$. It contains no basis of $R^2$. The statement becomes true if $S$ also spans $V$.
5. **Benar.** $Ax=b$ is consistent exactly when $b$ is a linear combination of the columns of $A$, that is, when $b\in\operatorname{Coll}(A)$ (Teorema 5.9).
6. **Benar.** Suppose $\mathbf{0}$ and $\mathbf{0}'$ are both zero elements. Then $\mathbf{0}=\mathbf{0}+\mathbf{0}'=\mathbf{0}'$.
7. **Benar.** Suppose $w$ and $w'$ are both negatives of $v$. Then $w=w+\mathbf{0}=w+(v+w')=(w+v)+w'=\mathbf{0}+w'=w'$.
8. **Benar.** The $x$-axis is $S=\{(x,0):x\in\mathbb{R}\}$. It contains $\mathbf{0}$, and for $(x,0),(y,0)\in S$ and a scalar $k$ we have $(x,0)+(y,0)=(x+y,0)\in S$ and $k(x,0)=(kx,0)\in S$.
9. **Benar.** Every vector space $V$ is a subspace of itself: $V\subseteq V$, and $V$ is closed under its own addition and scalar multiplication.
10. **Benar.** The line $y=x$ is $L=\{(t,t):t\in\mathbb{R}\}=\operatorname{span}\{(1,1)\}$. It contains $\mathbf{0}$, and for $(t,t),(u,u)\in L$ and a scalar $k$ we have $(t,t)+(u,u)=(t+u,t+u)\in L$ and $k(t,t)=(kt,kt)\in L$.
