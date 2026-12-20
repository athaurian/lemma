---
id: "alin-npc-lk-05-q04"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 4
question_label: "A4"
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-05-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (pp. 1-2)"
rubric_files: []
has_diagram: false
---

## Problem

Didefinisikan $T: \mathbb{R}^{3} \to \mathbb{R}^{2}$ dengan

$$T(x_{1}, x_{2}, x_{3}) = (x_{1} + x_{3}, 2x_{1} + x_{2} + 3x_{3})$$

Tentukanlah:

a. $Range(T) =$

b. $Kernel(T) =$

c. $Rank(T) =$

d. $Nulitas(T) =$

## Hint

Read $T$ as multiplication by its standard matrix. Then the range is the column space and the kernel is the null space of that matrix.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 1 & 3 \end{bmatrix}, \qquad T(x) = Ax.$$

**a. Range.**
$$Range(T) = Coll(A) = \operatorname{span}\{(1,2), (0,1), (1,3)\} = \operatorname{span}\{(1,2), (0,1)\}.$$
The two vectors $(1,2)$ and $(0,1)$ are independent, so they span $\mathbb{R}^{2}$. Hence $Range(T) = \mathbb{R}^{2}$.

**b. Kernel.** Solve $Ax = 0$:
$$x_{1} + x_{3} = 0 \quad\Rightarrow\quad x_{1} = -x_{3},$$
$$2x_{1} + x_{2} + 3x_{3} = 0 \quad\Rightarrow\quad x_{2} = -2x_{1} - 3x_{3} = -x_{3}.$$
With $x_{3} = t$,
$$Kernel(T) = \{t(-1,-1,1) : t \in \mathbb{R}\} = \operatorname{span}\{(-1,-1,1)\}.$$

**c. Rank.**
$$Rank(T) = \dim(Range(T)) = 2.$$

**d. Nulitas.**
$$Nulitas(T) = \dim(Kernel(T)) = 1.$$

As a check, $Rank(T) + Nulitas(T) = 2 + 1 = 3 = \dim(\mathbb{R}^{3})$.
