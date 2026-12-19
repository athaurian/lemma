---
id: "dm2-uas-reg-uas-q08"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Matematika Diskret 2 (2022/2023)"
paper_slug: "dm2-uas-2022"
question_number: 8
question_label: "8"
points: 15
language: "id"
topics:
  - "relations"
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-uas-reg-uas-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UAS.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE quiz attempt review (graded submission export): Question 8, Mark 15.00 out of 15.00 (Complete). It is an essay question answered on paper, so the PDF holds only the statement and the attempt's documentation box."
  - "Academic year and term come from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

[ESSAY] Soal ini untuk dijawab tulis tangan di lembar jawab folio yang tersedia. Tidak perlu menulis jawaban apapun di sini.

Diketahui $G$ merupakan graf berarah yang direpresentasikan dalam matrix ketetanggaan berikut.

$$
\begin{bmatrix}
1 & 1 & 1 & 1 \\
1 & 1 & 1 & 0 \\
1 & 0 & 1 & 0 \\
1 & 0 & 0 & 1
\end{bmatrix}
$$

1. Jika $G$ merepresentasikan relasi $R$ pada $X = \{a,b,c,d\}$, dengan asumsi urutan verteks pada matriks sama dengan urutan pada $X$, tentukan apakah $R$ merupakan relasi ekivalen atau bukan. Berikan justifikasi untuk setiap sifat yang dimiliki atau tidak dimiliki oleh $R$.
2. Diketahui $T$ merupakan relasi pada $Y = \{p,q,r,s\}$ dengan anggota $T = \{(p,p),(p,q),(p,r),(p,s),(q,p),(q,q),(r,p),(r,r),(r,s),(s,p),(s,s)\}$. Jika $H$ merupakan graf yang merepresentasikan relasi $T$, tentukan apakah graf $G$ dan graf $H$ saling isomorfik. Jika $G$ dan $H$ isomorfik, berikan pemetaan bijektif antara verteksnya dan tunjukkan bahwa pemetaan tersebut membuat $G$ dan $H$ isomorfik. Jika $G$ dan $H$ bukan isomorfik, jelaskan invarian graf yang dilanggar.

## Hint

For part 1, check the three defining properties directly on the matrix: every diagonal entry for reflexivity, and $M_{ij} = M_{ji}$ for symmetry. For part 2, compare the in/out-neighbour sets of each vertex, which are the multiset of row and column sums together with the loop pattern.

## Solution

**Part 1.** Reading the matrix in the order $a,b,c,d$, the relation is

$$R = \{(a,a),(a,b),(a,c),(a,d),(b,a),(b,b),(b,c),(c,a),(c,c),(d,a),(d,d)\}.$$

- **Refleksif (reflexive):** yes, all four diagonal entries are 1.
- **Simetris (symmetric):** no, $(b,c) \in R$ but $(c,b) \notin R$.
- **Transitif (transitive):** no, $(c,a) \in R$ and $(a,b) \in R$ but $(c,b) \notin R$.

Since it is neither symmetric nor transitive, $R$ is **bukan relasi ekivalen** (not an equivalence relation).

**Part 2.** The adjacency sets of $G$ are: $a \mapsto \{a,b,c,d\}$, $b \mapsto \{a,b,c\}$, $c \mapsto \{a,c\}$, $d \mapsto \{a,d\}$. The adjacency sets of $H$ are: $p \mapsto \{p,q,r,s\}$, $q \mapsto \{p,q\}$, $r \mapsto \{p,r,s\}$, $s \mapsto \{p,s\}$.

Take the bijection

$$f(a) = p, \quad f(b) = r, \quad f(c) = s, \quad f(d) = q.$$

It matches the adjacency sets one by one:

- $f(\{a,b,c,d\}) = \{p,r,s,q\} = \{p,q,r,s\}$
- $f(\{a,b,c\}) = \{p,r,s\}$
- $f(\{a,c\}) = \{p,s\}$
- $f(\{a,d\}) = \{p,q\}$

Hence $(u,v) \in R$ if and only if $(f(u), f(v)) \in T$, so $G$ and $H$ are isomorfik.

## Rubric Notes

Point weight printed in the source: Question 8, Mark 15.00 out of 15.00 (Complete).

The reviewed attempt's documentation box reads (verbatim):

1. R bukan relasi ekuivalen
2. G dan H isomorfik dengan fungsi bijektif f(a) = p, f(b) = r, f(c) = s, dan f(d) = q

Both conclusions were re-checked exhaustively in pipeline/verify/dm2-uas-reg-uas-q08.py.
