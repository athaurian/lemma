---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 6
question_label: "Contoh himpunan perentang (6)"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Item 2 defines the set P but prints Span(T); the label is a typo for Span(P)."
---

## Problem

Contoh himpunan perentang (6)

**1.** $S = \left\{\begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 0 \\ 1 & 3 \end{pmatrix}\right\}$

$\operatorname{Span}(S) =$

**2.** $P = \left\{\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\right\}$

$\operatorname{Span}(T) =$

**3.** $T = \left\{\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix}\right\}$

$\operatorname{Span}(T) =$

## Hint

Treat each $2 \times 2$ matrix as a vector of four entries. The span is then the set of all entry-wise linear combinations.

## Solution

**1.** $\begin{pmatrix} a & 2a \\ b & 3b \end{pmatrix}$ for $a, b \in \mathbb{R}$, since

$$a\begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix} + b\begin{pmatrix} 0 & 0 \\ 1 & 3 \end{pmatrix} = \begin{pmatrix} a & 2a \\ b & 3b \end{pmatrix}.$$

So $\operatorname{Span}(S) = \left\{\begin{pmatrix} a & 2a \\ b & 3b \end{pmatrix} \mid a, b \in \mathbb{R}\right\}$. This is the answer handwritten on the slide.

**2.** A combination is

$$\alpha\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} + \beta\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} + \gamma\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} \alpha & 2\beta + \gamma \\ \gamma & 0 \end{pmatrix}.$$

So $\operatorname{Span}(P) = \left\{\begin{pmatrix} a & b \\ c & 0 \end{pmatrix} \mid a, b, c \in \mathbb{R}\right\}$, the matrices whose lower-right entry is $0$. The printed label $\operatorname{Span}(T)$ is a typo for $\operatorname{Span}(P)$.

**3.** Here

$$\alpha\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} + \beta\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} + \gamma\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} + \delta\begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} \alpha & 2\beta \\ \gamma & 2\delta \end{pmatrix}.$$

As $\beta$ and $\delta$ range over the reals, $2\beta$ and $2\delta$ do too, so every $2 \times 2$ matrix appears:

$$\operatorname{Span}(T) = \left\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} \mid a, b, c, d \in \mathbb{R}\right\} = M_{2\times2}.$$
