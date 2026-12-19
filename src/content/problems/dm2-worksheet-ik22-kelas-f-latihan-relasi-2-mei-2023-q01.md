---
id: "dm2-worksheet-ik22-kelas-f-latihan-relasi-2-mei-2023-q01"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Relasi 2 Mei 2023 (Matematika Diskret 2 Genap 2022/2023)"
paper_slug: "dm2-worksheet-ik22-kelas-f-latihan-relasi-2-mei-2023"
question_number: 1
question_label: "1"
points: 50
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-ik22-kelas-f-latihan-relasi-2-mei-2023-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Latihan/[Kelas F] Latihan Relasi 2 Mei 2023.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The relation and the set in the statement are drawn as vector outlines without a text layer, so they were read from a 300 dpi page render and cross-checked against the span dump."
  - "The source is a graded Moodle attempt. It reveals the quiz's correct answers for part b and marks the entered matrix of part c entry by entry. The revealed answers agree with the computed solutions."
  - "The statement prints the typo 'rekivalen' for 'ekivalen'. It is kept verbatim."
  - "The printed question maximum is 50.00 points. No per-part weights are printed."
---

## Problem

Diberikan relasi

$$R = \{(1,4),(5,5),(2,4),(5,3),(4,2),(1,1),(3,5)\} \cup \{(4,4),(5,5),(4,2),(2,4)\}$$

pada himpunan $A = \{1,2,3,4,5\}$

a. Lengkapi $M_R$ sebagai representasi matriks dari relasi $R$ (diasumsikan urutan baris dan kolom sesuai dengan urutan elemen pada himpunan $A$)

b. Tentukan sifat apa saja yang tidak dimiliki oleh relasi $R$

- Refleksif
- Irefliksif
- Simetri
- Transitif
- Asimetri
- Antisimetri

c. Lengkapi $M_R$ sedemikian hingga $R$ merupakan relasi ekivalen.

d. Relasi rekivalen menghasilkan sebanyak $\ldots$ kelas ekivalen.

## Hint

First simplify the union and write $R$ as a roster of pairs. Build $M_R$ with rows and columns indexed $1$ to $5$ in order. For each property, look for its shortest counterexample: a missing loop breaks reflexivity, one loop breaks irreflexivity, a one-way pair breaks symmetry, a missing shortcut breaks transitivity, a loop breaks asymmetry, and a two-way pair between distinct elements breaks antisymmetry. The smallest equivalence relation containing $R$ has as classes the connected components of $R$ read as an undirected graph.

## Solution

Simplifying the union,

$$R = \{(1,1),(1,4),(2,4),(3,5),(4,2),(4,4),(5,3),(5,5)\}.$$

**Part a.** With rows and columns indexed by $1,2,3,4,5$ in that order, the entry $(i,j)$ of $M_R$ is $1$ exactly when $(i,j) \in R$:

$$M_R = \begin{pmatrix} 1&0&0&1&0\\ 0&0&0&1&0\\ 0&0&0&0&1\\ 0&1&0&1&0\\ 0&0&1&0&1 \end{pmatrix}.$$

**Part b.** None of the six properties is satisfied:

- Refleksif fails because $(2,2) \notin R$ and $(3,3) \notin R$.
- Irefliksif fails because $(1,1) \in R$, and also $(4,4),(5,5) \in R$.
- Simetri fails because $(1,4) \in R$ while $(4,1) \notin R$.
- Transitif fails because $(2,4) \in R$ and $(4,2) \in R$ while $(2,2) \notin R$.
- Asimetri fails because the loop $(1,1)$ belongs to $R$.
- Antisimetri fails because $(2,4) \in R$ and $(4,2) \in R$ while $2 \neq 4$.

So all six properties are not possessed: Refleksif, Irefliksif, Simetri, Transitif, Asimetri, Antisimetri.

**Part c.** The smallest equivalence relation containing $R$ has as its classes the connected components of $R$ viewed as an undirected graph. The pairs link $1, 2, 4$ into one component and $3, 5$ into another, so the classes are $\{1,2,4\}$ and $\{3,5\}$. The completed matrix is

$$M_R = \begin{pmatrix} 1&1&0&1&0\\ 1&1&0&1&0\\ 0&0&1&0&1\\ 1&1&0&1&0\\ 0&0&1&0&1 \end{pmatrix}.$$

**Part d.** The relation has $2$ equivalence classes, $\{1,2,4\}$ and $\{3,5\}$.
