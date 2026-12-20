---
id: "alin-npc-lk-04-q22"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 22
question_label: "B7"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan suatu subset $S$ dari ruang vektor $V$. Jelaskan prosedur untuk menentukan apakah $S$ merupakan subruang dari $V$. Jelaskan juga mengapa kita tidak perlu membuktikan seluruh aksioma ruang vektor untuk menyimpulkan hal tersebut. Selanjutnya, berikan tiga contoh subruang dari $M^{2 \times 2}$ selain $\{\mathbf{0}\}$ dan $M^{2 \times 2}$.

## Hint

Three checks suffice: zero, closed under addition, closed under scalar multiplication. Everything else is inherited from $V$. For the examples, impose a linear condition on the entries.

## Solution

**Procedure.** To show that $S \subseteq V$ is a subspace of $V$:

1. Show that $S$ is nonempty, usually by checking $\mathbf{0} \in S$.
2. Show that $S$ is closed under addition: for all $\mathbf{u}, \mathbf{v} \in S$, $\mathbf{u} + \mathbf{v} \in S$.
3. Show that $S$ is closed under scalar multiplication: for all $\mathbf{u} \in S$ and $k \in \mathbb{R}$, $k\mathbf{u} \in S$.

**Why the other axioms are automatic.** Since $S \subseteq V$ and both use the same operations, properties such as commutativity, associativity, distributivity, and the scalar axioms hold in $S$ because they already hold in $V$. What could fail is that the operations send elements outside $S$, that $S$ misses the zero vector, or that it misses additive inverses. The three checks above cover exactly this: closure makes the operations well-defined, $k = 0$ gives $\mathbf{0} \in S$, and $k = -1$ gives $-\mathbf{u} \in S$ for each $\mathbf{u}$. So there is no need to re-prove the inherited axioms.

**Three subspaces of $M^{2 \times 2}$** (besides $\{\mathbf{0}\}$ and $M^{2 \times 2}$):

- The symmetric matrices $S_1 = \{A \in M^{2 \times 2} : A^{T} = A\} = \left\{\begin{bmatrix} a & b \\ b & c \end{bmatrix} : a,b,c \in \mathbb{R}\right\}$. It contains $\mathbf{0}$, and $(A + B)^{T} = A^{T} + B^{T}$ and $(kA)^{T} = kA^{T}$ keep sums and scalar multiples symmetric.
- The upper triangular matrices $S_2 = \left\{\begin{bmatrix} a & b \\ 0 & c \end{bmatrix} : a,b,c \in \mathbb{R}\right\}$. Sums and scalar multiples of upper triangular matrices are upper triangular, and $\mathbf{0}$ is upper triangular.
- The diagonal matrices $S_3 = \left\{\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix} : a,b \in \mathbb{R}\right\}$. It is closed under addition and scalar multiplication and contains $\mathbf{0}$.

Other valid examples include the skew-symmetric matrices and the matrices with trace $0$.
