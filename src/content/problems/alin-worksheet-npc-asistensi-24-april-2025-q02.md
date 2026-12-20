---
id: "alin-worksheet-npc-asistensi-24-april-2025-q02"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: '$(W^{\perp})^{\perp} = W$'
  - key: "b"
    text: 'Jika $W = \{0\}$ maka $W^{\perp} = V$'
  - key: "c"
    text: '$W^{\perp}$ dan $W$ tidak saling asing'
  - key: "d"
    text: 'Jika $V = R^n$ dan $W$ adalah $\operatorname{Coll}(A)$, maka $W^{\perp} = \operatorname{Null}(A^T)$'
  - key: "e"
    text: "Semua jawaban SALAH"
correct_choice: "e"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No official answer key. The yellow highlight on the scan is a student annotation, not a key."
  - "The involution property of the orthogonal complement is used here as a theorem for finite-dimensional inner product spaces, matching the course RHKD notes ('Jika W subruang dari RHKD berdimensi hingga V')."
---

## Problem

$V$ adalah ruang hasil kali dalam dan $W$ adalah subruang dari $V$. Berikut ini pernyataan SALAH tentang ortogonal komplemen

a. $(W^{\perp})^{\perp} = W$

b. Jika $W = \{0\}$ maka $W^{\perp} = V$

c. $W^{\perp}$ dan $W$ tidak saling asing

d. Jika $V = R^n$ dan $W$ adalah $\operatorname{Coll}(A)$, maka $W^{\perp} = \operatorname{Null}(A^{T})$

e. Semua jawaban SALAH

## Hint

Check each statement against the standard properties of the orthogonal complement. For d, recall $\operatorname{Coll}(A)^{\perp} = \operatorname{Null}(A^{T})$.

## Solution

Work in a finite-dimensional inner product space, as in the course notes.

- **a is true.** $W \subseteq (W^{\perp})^{\perp}$ always, and for finite-dimensional $V$ the dimensions add up: $\dim W + \dim W^{\perp} = \dim V = \dim W^{\perp} + \dim (W^{\perp})^{\perp}$, which gives $(W^{\perp})^{\perp} = W$.
- **b is true.** If $W = \{0\}$, then $\langle v, 0 \rangle = 0$ for every $v \in V$, hence every vector lies in $W^{\perp}$ and $W^{\perp} = V$.
- **c is true.** Both subspaces contain the zero vector, $0 \in W \cap W^{\perp}$, hence they are not mutually disjoint ("tidak saling asing"). In fact $W \cap W^{\perp} = \{0\}$.
- **d is true.** $x \perp \operatorname{Coll}(A)$ means $x \cdot Au = 0$ for every $u$, that is $A^{T}x = 0$. Hence $\operatorname{Coll}(A)^{\perp} = \operatorname{Null}(A^{T})$.

Every one of a-d is a true statement, hence the only false statement is **e**, "Semua jawaban SALAH". The answer is **e**.
