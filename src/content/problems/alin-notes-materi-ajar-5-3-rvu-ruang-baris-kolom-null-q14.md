---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 14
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 40)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Ten true/false items with reasons, grouped as one post-test problem."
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

1. Salah. Kardinalitas dan dimensi adalah hal berbeda. Ruang vektor $\mathbb{R}^2$ memiliki kardinalitas tak hingga, tetapi dimensinya $2$. Sebaliknya, ruang polinomial $\mathbb{R}[x]$ berdimensi tak hingga.
2. Salah sebagaimana ditulis. $R^2=\{(x,y)\}$ bukan himpunan bagian dari $R^3=\{(x,y,z)\}$. Yang benar, himpunan $\{(x,y,0)\}$ adalah subruang dari $R^3$ yang isomorfik dengan $R^2$.
3. Salah. Himpunan perentang belum tentu bebas linier. Contoh: $V=R^2$ dan $S=\{(1,0),(0,1),(1,1)\}$ merentang $R^2$, tetapi $S$ bergantung linier sehingga bukan basis. $S$ adalah basis jika dan hanya jika $S$ merentang dan bebas linier.
4. Salah. $n+1$ vektor pasti bergantung linier, tetapi $S$ belum tentu memuat $n$ vektor yang bebas linier. Contoh: $V=R^2$ dan $S=\{(1,0),(2,0),(3,0)\}$ tidak memuat basis $R^2$. Pernyataan ini benar jika $S$ juga merentang $V$.
5. Benar. $Ax=b$ konsisten jika dan hanya jika $b$ adalah kombinasi linier kolom-kolom $A$, yaitu $b\in\operatorname{Coll}(A)$ (Teorema 5.9).
6. Benar. Jika $\mathbf{0}$ dan $\mathbf{0}'$ keduanya elemen nol, maka $\mathbf{0}=\mathbf{0}+\mathbf{0}'=\mathbf{0}'$.
7. Benar. Jika $w$ dan $w'$ keduanya negatif dari $v$, maka $w=w+\mathbf{0}=w+(v+w')=(w+v)+w'=\mathbf{0}+w'=w'$.
8. Benar. Sumbu-$x$ adalah $S=\{(x,0): x\in\mathbb{R}\}$. Himpunan ini memuat $\mathbf{0}$, dan untuk sembarang $(x,0),(y,0)\in S$ dan skalar $k$ berlaku $(x,0)+(y,0)=(x+y,0)\in S$ dan $k(x,0)=(kx,0)\in S$.
9. Benar. Setiap ruang vektor $V$ adalah subruang dari dirinya sendiri, karena $V\subseteq V$ dan $V$ tertutup terhadap operasi yang sama.
10. Benar. Garis $y=x$ adalah $L=\{(t,t): t\in\mathbb{R}\}=\operatorname{span}\{(1,1)\}$. Untuk $(t,t),(u,u)\in L$ dan skalar $k$ berlaku $(t,t)+(u,u)=(t+u,t+u)\in L$ dan $k(t,t)=(kt,kt)\in L$, serta $(0,0)\in L$.
