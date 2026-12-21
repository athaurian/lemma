---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 15
question_label: "Refleksi"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Refleksi

Tuliskan pengertian relasi, fungsi, transformasi linear, dan operator linear.

Apa kekhasan dari transformasi linear di ruang Euclid?

Apa kaitan matriks $m \times n$ dengan transformasi linear?

## Hint

Recall that a relation is any set of ordered pairs, a function is a relation with exactly one output per input, and linearity adds two preservation rules. Then connect an $m \times n$ matrix to a map from $\mathbb{R}^n$ to $\mathbb{R}^m$.

## Solution

- Relasi dari himpunan $A$ ke $B$ adalah sebarang himpunan pasangan terurut, yaitu himpunan bagian dari $A \times B$.
- Fungsi dari $A$ ke $B$ adalah relasi yang memasangkan setiap anggota $A$ dengan tepat satu anggota $B$.
- Transformasi linear adalah fungsi $T: V \to W$ antara ruang vektor yang memenuhi $T(u + v) = T(u) + T(v)$ dan $T(ku) = kT(u)$ untuk semua $u, v \in V$ dan setiap skalar $k$.
- Operator linear adalah transformasi linear dengan domain sama dengan kodomain, yaitu $T: V \to V$.
- Kekhasan transformasi linear di ruang Euclid: setiap transformasi linear $T: \mathbb{R}^n \to \mathbb{R}^m$ dapat dinyatakan sebagai perkalian dengan matriks standarnya, $T(x) = [T]x$, dengan $[T]$ berordo $m \times n$ dan kolom ke-$j$ sama dengan $T(e_j)$. Transformasi linear di ruang Euclid karena itu identik dengan perkalian matriks, komposisi transformasi bersesuaian dengan perkalian matriks, dan sifat transformasi terbaca dari matriksnya.
- Kaitan matriks $m \times n$ dengan transformasi linear: setiap matriks $A$ berordo $m \times n$ mendefinisikan transformasi linear $T_A: \mathbb{R}^n \to \mathbb{R}^m$ dengan $T_A(x) = Ax$. Sebaliknya setiap transformasi linear dari $\mathbb{R}^n$ ke $\mathbb{R}^m$ mempunyai matriks standar tunggal berordo $m \times n$. Jumlah baris sama dengan dimensi kodomain dan jumlah kolom sama dengan dimensi domain.
