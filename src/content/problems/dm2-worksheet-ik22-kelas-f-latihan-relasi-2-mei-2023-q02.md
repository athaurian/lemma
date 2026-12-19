---
id: "dm2-worksheet-ik22-kelas-f-latihan-relasi-2-mei-2023-q02"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Relasi 2 Mei 2023 (Matematika Diskret 2 Genap 2022/2023)"
paper_slug: "dm2-worksheet-ik22-kelas-f-latihan-relasi-2-mei-2023"
question_number: 2
question_label: "2"
points: 50
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-ik22-kelas-f-latihan-relasi-2-mei-2023-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Latihan/[Kelas F] Latihan Relasi 2 Mei 2023.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The relation and the set in the statement are drawn as vector outlines without a text layer, so they were read from a 300 dpi page render and cross-checked against the span dump."
  - "The source is a graded Moodle attempt. It reveals the quiz's correct answers for parts a, c and d and marks the completed matrix of part b as correct. The revealed answers agree with the computed solutions."
  - "The Hasse diagram referred to by 'berikut' in part d is not present in the PDF export. The statements are answered from the poset itself."
  - "The printed question maximum is 50.00 points. No per-part weights are printed."
---

## Problem

Diberikan relasi

$$R = \{(1,1),(1,4),(2,4),(3,5),(4,3),(5,5)\}$$

pada himpunan $A = \{1,2,3,4,5\}$

a. Agar $R$ merupakan sebuah partial order atau relasi setara terurut, maka diperlukan penutup apa saja dari relasi $R$?

- Transitif
- Simetri
- Refleksif

b. Tentukan penutup dari relasi $R$ tersebut sedemikian hingga $R$ merupakan relasi setara terurut dengan melengkapi $M_R$ berikut sebagai representasi matriks $R$.

c. Pilih semua pernyataan yang tepat

- $(A,R)$ merupakan well ordered set
- $(A,R)$ bukan merupakan total order
- $(A,R)$ merupakan non strict poset
- $(A,R)$ merupakan lattice

d. Lengkapi pernyataan terkait Diagram Hasse yang terbentuk dari poset $(A,R)$ berikut.

- Terdapat sebanyak $\ldots$ pasang elemen yang incomparable
- Elemen terbesar sama dengan elemen maksimal (Benar / Salah)
- Elemen terkecil sama dengan elemen minimal (Benar / Salah)

## Hint

A partial order requires reflexivity, antisymmetry, and transitivity. Check which of those $R$ already satisfies before adding anything. The closure is the reflexive and transitive closure, and you can read it off by chaining pairs such as $(1,4)$ then $(4,3)$. For the poset statements, compare elements pairwise, and for the Hasse diagram find the cover relations, the pairs with no intermediate element between them.

## Solution

Start from $R = \{(1,1),(1,4),(2,4),(3,5),(4,3),(5,5)\}$. The reflexive closure adds $(2,2),(3,3),(4,4)$, and the transitive closure then adds $(1,3),(1,5),(2,3),(2,5),(4,5)$:

$$P = \{(1,1),(1,3),(1,4),(1,5),(2,2),(2,3),(2,4),(2,5),(3,3),(3,5),(4,3),(4,4),(4,5),(5,5)\}.$$

$P$ is reflexive, antisymmetric and transitive, so it is a partial order, that is, a non strict poset.

**Part a.** Refleksif and Transitif. $R$ is already antisymmetric, but it is not reflexive because $(2,2),(3,3),(4,4)$ are missing, and it is not transitive because $(1,4) \in R$ and $(4,3) \in R$ while $(1,3) \notin R$. Simetri is not wanted: $R$ is not symmetric, and adding reverse pairs would put $(3,4)$ next to $(4,3)$, which breaks antisymmetry.

**Part b.** With rows and columns in the order $1,2,3,4,5$, the matrix of $P$ is

$$M_R = \begin{pmatrix} 1&0&1&1&1\\ 0&1&1&1&1\\ 0&0&1&0&1\\ 0&0&1&1&1\\ 0&0&0&0&1 \end{pmatrix}.$$

**Part c.** The second and the third statements are correct.

- $(A,R)$ merupakan well ordered set: false. The subset $\{1,2\}$ has no least element, so the poset is not well ordered.
- $(A,R)$ bukan merupakan total order: true. Neither $(1,2)$ nor $(2,1)$ belongs to $P$, so $1$ and $2$ are incomparable.
- $(A,R)$ merupakan non strict poset: true, since $P$ is a reflexive partial order.
- $(A,R)$ merupakan lattice: false. For the pair $\{1,2\}$ the upper bounds are $\{3,4,5\}$ with least element $4$, but the lower bounds are $\{1,2\}$ with no greatest element, which means the pair has no greatest lower bound.

**Part d.** The cover relations are $(1,4),(2,4),(4,3),(3,5)$. The Hasse diagram is the chain $1 < 4 < 3 < 5$ together with $2 < 4$, so each cover relation is drawn as an edge.

- Incomparable pairs: only $\{1,2\}$, giving a count of $1$ pasang.
- Elemen terbesar sama dengan elemen maksimal: Benar. The greatest element is $5$ and the only maximal element is $5$.
- Elemen terkecil sama dengan elemen minimal: Salah. The poset has no least element, while the minimal elements are $1$ and $2$.
