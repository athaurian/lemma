---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 26
question_label: "Latihan Soal Isian"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The handwritten answer for item 1 on the slide is {(-b,-b) | b in R}, which equals W itself and is not the orthogonal complement. The correct complement is {(-b,b) | b in R}."
  - "Academic year and term are not printed on the slides."
---

## Problem

1. $W = \{(a,a) \mid a \in R\}$, $W^\perp = \ldots$
2. $U = \{(a,b,0,0) \mid a,b \in R\}$ subruang $R^4$, $U^\perp = \ldots$

## Hint

A vector $(x,y)$ lies in $W^\perp$ when $(x,y)\cdot(a,a) = 0$ for every $a$. For $U$, find all $(x,y,z,w)$ orthogonal to both $(1,0,0,0)$ and $(0,1,0,0)$.

## Solution

1. $W = \{(a,a) \mid a \in R\}$ dibangkitkan oleh $(1,1)$. Untuk $\mathbf{v} = (x,y)$,
   $$\langle(x,y), (a,a)\rangle = ax + ay = a(x+y) = 0 \text{ untuk setiap } a,$$
   sehingga harus $x + y = 0$, yaitu $y = -x$. Jadi
   $$W^\perp = \{(-b, b) \mid b \in R\} = \operatorname{span}\{(1,-1)\}.$$
   Perhatikan bahwa $W^\perp$ adalah garis $y = -x$, bukan garis $y = x$.

2. $U = \{(a,b,0,0)\} = \operatorname{span}\{(1,0,0,0), (0,1,0,0)\}$. Vektor $(x,y,z,w)$ ortogonal dengan keduanya jika $x = 0$ dan $y = 0$. Jadi
   $$U^\perp = \{(0,0,c,d) \mid c,d \in R\},$$
   yaitu bidang yang dibangkitkan oleh $(0,0,1,0)$ dan $(0,0,0,1)$.

Catatan: jawaban tertulis pada slide untuk item 1, $\{(-b,-b) \mid b \in R\}$, sama dengan $W$ sendiri, sehingga bukan komplemen ortogonalnya. Jawaban yang benar adalah $\{(-b,b) \mid b \in R\}$.
