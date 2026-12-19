---
id: "dm2-postclass-quiz-08-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 08 - Tipe P (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-08-p"
question_number: 2
question_label: "2P"
points: 35
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 16 April 2026) as 2025/2026 Even."
  - "Sub-part weights printed in the source: a. 14, b. 21."
---

## Problem

Tentukan apakah setiap relasi berikut merupakan relasi ekivalen pada himpunan $A = \{1,2,3,4,5\}$. Jika merupakan relasi ekivalen, buktikan. Jika bukan merupakan relasi ekivalen, jelaskan semua sifat yang tidak terpenuhi dan berikan contoh penyangkal.

a. [14] $R_1 = \{(1,1), (1,2), (1,4), (1,5), (2,1), (2,2), (2,4), (3,3), (3,5), (4,1), (4,4), (5,1), (5,3), (5,5)\}$

b. [21] $R_2 = \{(1,1), (1,2), (1,5), (2,1), (2,2), (2,5), (3,3), (3,4), (4,3), (4,4), (5,1), (5,2), (5,5)\}$

## Hint

An equivalence relation must be reflexive, symmetric, and transitive. A single missing pair refutes a property, while a relation that splits $A$ into blocks with every pair inside a block present is an equivalence relation.

## Solution

**a. $R_1$ is not an equivalence relation.**

- Reflexive: all of $(1,1), (2,2), (3,3), (4,4), (5,5)$ belong to $R_1$.
- Not symmetric: $(2,4) \in R_1$ but $(4,2) \notin R_1$.
- Not transitive: $(5,1) \in R_1$ and $(1,2) \in R_1$, but $(5,2) \notin R_1$. Equivalently, $(1,5), (5,3) \in R_1$ while $(1,3) \notin R_1$.

**b. $R_2$ is an equivalence relation.**

- Reflexive: all five diagonal pairs belong to $R_2$.
- Symmetric: every pair occurs together with its reverse, and $(2,5)$ pairs with $(5,2)$.
- Transitive: $R_2 = \{1,2,5\} \times \{1,2,5\} \cup \{3,4\} \times \{3,4\}$. Each block is a full Cartesian product, so a chain $(a,b), (b,c)$ stays inside one block and $(a,c)$ is present.

The equivalence classes are $\{1,2,5\}$ and $\{3,4\}$.

## Rubric Notes

Official solution, verbatim:

**a.** Bukan relasi ekivalen, sifat-sifat yang tidak terpenuhi:

- $R_1$ tidak bersifat transitif karena $R_1$ memiliki anggota $(5,1)$ dan $(1,2)$, tetapi tidak memiliki anggota $(5,2)$.
- $R_1$ tidak simetri karena $R_1$ memiliki anggota $(2,4)$ tetapi tidak memiliki anggota $(4,2)$

ATAU

Bisa menggunakan representasi graf berarah maupun matriks untuk menunjukkan bahwa ada sifat yang tidak terpenuhi dengan menyebutkan kesalahan/counterexamplenya.

**b.** Relasi ekivalen, bisa ditunjukkan secara eksplisit bahwa semua sifat terpenuhi.

- $R_2$ bersifat refleksif, opsi penjelasan:
  - Terdapat tuple $(1,1), (2,2), (3,3), (4,4), (5,5)$ pada relasi $R_2$
  - Pada representasi grafnya, ditunjukkan/ditandai terdapat loop pada setiap vertex
  - Pada representasi matriks, ditunjukkan/ditandai diagonal utama bernilai 1 semua.
- $R_2$ bersifat simetri, opsi penjelasan:
  - $(1,2) \in R_2 \wedge (2,1) \in R_2$; $(1,5) \in R_2 \wedge (5,1) \in R_2$; $(2,5) \in R_2 \wedge (5,2) \in R_2$; $(3,4) \in R_2 \wedge (4,3) \in R_2$
  - Pada representasi graf, ditunjukkan/ditandai bahwa setiap edge memiliki edge balik
  - Pada representasi matriks, ditunjukkan/ditandai bahwa setiap cell yang bernilai 1, cerminannya bernilai 0.
- $R_2$ bersifat transitif, opsi penjelasan:
  - Daftar semua tuple yang membuat transitif
  - Untuk sembarang $a, b, c$ anggota $A = \{1,2,3,4,5\}$, setiap ada relasi $(a, b)$ dan $(b, c)$, selalu ada edge pintas $(a, c)$.
  - Menggunakan matriks, tandai cell-cell yang memenuhi sifat transitif

ATAU

Berdasarkan representasi grafnya, tunjukkan bahwa terdapat kelompok node (subgraf) yang terbentuk, dengan setiap pasang node pada masing-masing kelompok memiliki relasi yang lengkap (loop, edge bolak-balik, dan edge pintas)